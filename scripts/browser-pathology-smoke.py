#!/usr/bin/env python3
"""Automated local-browser smoke test; no user account or cloud state is touched."""
from __future__ import annotations
import os
import time
from pathlib import Path
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait

BASE = os.getenv("VPQ_TEST_URL", "http://127.0.0.1:8765/")
OUT = Path(os.getenv("VPQ_SHOT_DIR", "artifacts/game-visual-smoke"))
OUT.mkdir(parents=True, exist_ok=True)
opts = Options()
opts.add_argument("--headless=new")
opts.add_argument("--no-sandbox")
opts.add_argument("--disable-dev-shm-usage")
opts.add_argument("--disable-background-networking")
opts.add_argument("--window-size=1440,900")
opts.add_argument("--force-device-scale-factor=1")
opts.add_argument("--disable-gpu")
opts.add_argument("--disable-features=Translate")
driver = webdriver.Chrome(options=opts)
wait = WebDriverWait(driver, 25)

def room():
    return driver.execute_script("return document.querySelector('#stage')?.dataset?.room || ''")

def travel(target):
    driver.execute_script("""
      const button=document.querySelector('#roomnav [data-room="'+arguments[0]+'"]');
      if(!button)throw new Error('Missing room navigation: '+arguments[0]);
      button.click();
    """, target)
    wait.until(lambda _: room() == target)

def shot(label):
    time.sleep(0.45)
    driver.save_screenshot(str(OUT / (label + ".png")))

try:
    driver.get(BASE + "?vpq_enter=1&room=reception")
    wait.until(lambda _: driver.execute_script("return !!window.VPQ_PATH_FINAL?.open && !!document.querySelector(\'#roomnav button[data-room=study]\')"))
    # Test actual Final Mode destinations and the unified staged case renderer.
    driver.execute_script("window.VPQ_PATH_FINAL.open()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal=pathhome]')"))
    for action, expected in (("visual","Visual Study Guides"),("minihome","Lecture Mini-Exams"),("pathhome","Pathogen mastery"),("sharedphotos","Shared pathology photograph library"),("comparehome","Comparative visual practice"),("mockhome","Final exam rehearsal"),("remedhome","Adaptive remediation"),("recaphome","Course review"),("inventory","Lecture knowledge inventory")):
        driver.execute_script("document.querySelector('[data-pfinal='+arguments[0]+']').click()",action)
        wait.until(lambda _: expected.lower() in driver.find_element(By.ID,"modalBody").text.lower())
        driver.execute_script("document.querySelector('[data-pfinal=home]').click()")
    # All audited difficulty levels must be selectable and return eligible pathogen cards.
    driver.execute_script("""
      const s=document.querySelector('[data-pfinal-filter=category]');
      s.value='pathogen';s.dispatchEvent(new Event('change',{bubbles:true}));
    """)
    for level in ("Foundation","Understanding","Applied","Advanced"):
        count = driver.execute_script("""
          const s=document.querySelector('[data-pfinal-filter=difficulty]');
          if(![...s.options].some(o=>o.value===arguments[0]))return -1;
          s.value=arguments[0];s.dispatchEvent(new Event('change',{bubbles:true}));
          const text=document.querySelector('#modalBody').innerText;
          return Number(text.match(/(\\d+) matching questions/)?.[1]||0);
        """, level)
        assert count > 0, f"No eligible pathogen questions for {level}"
    driver.execute_script("""
      for(const key of ['difficulty','category']){
        const s=document.querySelector('[data-pfinal-filter='+key+']');
        s.value='all';s.dispatchEvent(new Event('change',{bubbles:true}));
      }
    """)
    # Mechanism questions must be reachable through the existing focused-skill menu.
    driver.execute_script("document.querySelector('[data-pfinal=pathhome]').click()")
    assert driver.execute_script("""
      const b=document.querySelector('[data-pfinal="pathpractice:skill%3Amechanism"]');
      return b&&!b.disabled&&b.closest('.pf-box').textContent.includes('Explain pathogenesis and sequelae');
    """), "Mechanism practice unavailable"
    driver.execute_script("window.VPQ_PATH_FINAL.open()")
    # Phase 1C.2: built-in and published-parent pathways expose four linked questions.
    driver.execute_script("document.querySelector('[data-pfinal=genhome]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal=etiohome]')"))
    driver.execute_script("document.querySelector('[data-pfinal=etiohome]').click()")
    wait.until(lambda _: len(driver.find_elements(By.CSS_SELECTOR, ".pf-etio-card")) == 100)
    # Every visible etiology pathway has at least two eligible linked questions.
    assert driver.execute_script("""
      const cards=[...document.querySelectorAll('.pf-etio-card')];
      return cards.length===100&&cards.every(c=>{
        const b=c.querySelector('[data-pfinal^="pathpractice:association"]');
        return b&&!b.disabled&&Number(b.textContent.match(/(\\d+) questions/)?.[1]||0)>=2;
      });
    """), "Single-question or unavailable etiology pathway remains"

    assert driver.execute_script("""
      const ids=['ehv','fip','tyzzer','cav-hep','rumen-liver','bacillary-hb',
        'sys-salmonella','parvo-crypt','rota','phf','ovis','bcanis','lepto-renal',
        'renal-fip','fasciola','sys-ascaris','pub:pathogen-v1:032',
        'pub:pathogen-v1:038','pub:fluke-sequence-v1:cattle',
        'pub:fluke-sequence-v1:sheep','pub:fluke-sequence-v1:deer'];
      return ids.every(id=>{
        const card=[...document.querySelectorAll('[data-pathway-id]')].find(c=>c.dataset.pathwayId===id);
        const b=card?.querySelector('[data-pfinal^="pathpractice:association"]');
        return b&&!b.disabled&&/\\(4 questions\\)/.test(b.textContent);
      });
    """), "Expanded pathway question counts incorrect"
    driver.execute_script("""
      const c=[...document.querySelectorAll('[data-pathway-id]')].find(c=>c.dataset.pathwayId==='pub:fluke-sequence-v1:cattle');
      c.open=true;c.querySelector('[data-pfinal^="pathpractice:association"]').click();
    """)
    wait.until(lambda _: driver.execute_script("""return !!document.querySelector('[data-pfinal^="answer:"]')"""))
    fluke_prompts = {
        "At necropsy, a cow has dark hepatic migration tracts and adult flukes enclosed in thick, closed fibrous parenchymal cysts. Which association best explains the finding?",
        "A cow has adult giant liver flukes in closed fibrous parenchymal cysts with limited egg access to bile ducts. What host role does this represent?",
        "Which lesion location distinguishes the typical giant liver fluke infection in cattle from chronic Fasciola hepatica infection?",
        "A cow and a deer both harbor adult Fascioloides magna. The cow has closed fibrous hepatic cysts; the deer has patent cysts. Why is fecal egg detection less reliable in the cow?",
    }
    assert driver.find_element(By.CSS_SELECTOR, "#modalBody h3").text in fluke_prompts
    # Master the four distinct cards; a subsequent ordinary launch must not replay them.
    reviewed_fluke_prompts = set()
    for _ in range(4):
        wait.until(lambda _: driver.execute_script("""return !!document.querySelector('[data-pfinal^="answer:"]:not([disabled])')"""))
        prompt = driver.find_element(By.CSS_SELECTOR, "#modalBody h3").text
        assert prompt in fluke_prompts and prompt not in reviewed_fluke_prompts
        reviewed_fluke_prompts.add(prompt)
        driver.execute_script("""document.querySelector('[data-pfinal^="answer:"]').click();const b=document.querySelector('[data-pfinal=submitmulti]');if(b)b.click();""")
        wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal=got]')"))
        driver.execute_script("document.querySelector('[data-pfinal=got]').click()")
    wait.until(lambda _: "Session complete" in driver.find_element(By.ID,"modalBody").text)
    driver.execute_script("document.querySelector('[data-pfinal=contextback]').click()")
    wait.until(lambda _: "Etiology Pathways" in driver.find_element(By.ID,"modalBody").text)
    driver.execute_script("""
      const c=[...document.querySelectorAll('[data-pathway-id]')].find(c=>c.dataset.pathwayId==='pub:fluke-sequence-v1:cattle');
      c.open=true;c.querySelector('[data-pfinal^="pathpractice:association"]').click();
    """)
    wait.until(lambda _: "All questions reviewed" in driver.find_element(By.ID,"modalBody").text)
    driver.execute_script("""document.querySelector('[data-pfinal^="pathconfirm:"]').click()""")
    wait.until(lambda _: driver.execute_script("""return !!document.querySelector('[data-pfinal^="answer:"]')"""))
    assert driver.find_element(By.CSS_SELECTOR, "#modalBody h3").text in fluke_prompts
    driver.execute_script("document.querySelector('[data-pfinal=contextback]').click()")
    wait.until(lambda _: "Etiology Pathways" in driver.find_element(By.ID,"modalBody").text)
    driver.execute_script("window.VPQ_PATH_FINAL.open()")
    # Verify the lecture-linked visual etiology collection, search and existing practice routes.
    driver.execute_script("document.querySelector('[data-pfinal=genhome]').click()")
    driver.execute_script("document.querySelector('[data-pfinal=etiohome]').click()")
    wait.until(lambda _: len(driver.find_elements(By.CSS_SELECTOR, ".pf-etio-card")) == 100)
    assert driver.execute_script("""
      const cards=[...document.querySelectorAll('.pf-etio-card')];
      return ['Clostridium chauvoei','Lawsonia intracellularis','Mannheimia haemolytica',
              'Pseudomonas','Escherichia coli'].every(term=>cards.some(c=>c.textContent.includes(term)));
    """), "Requested etiology associations missing"
    driver.execute_script("""
      document.querySelector('[data-pfinal-etio-search]').value='brainstem';
      document.querySelector('[data-pfinal=etiosearch]').click();
    """)
    assert driver.execute_script("""
      const cards=[...document.querySelectorAll('.pf-etio-card')];
      return cards.length>0&&cards.length<100&&cards.every(c=>c.textContent.toLowerCase().includes('brainstem'));
    """), "Etiology search failed"
    driver.execute_script("""
      const s=document.querySelector('[data-pfinal-etio-direction]');
      s.value='site';s.dispatchEvent(new Event('change',{bubbles:true}));
    """)
    assert driver.execute_script("return document.querySelector('.pf-etio-node small').textContent==='Location'")
    driver.execute_script("document.querySelector('[data-pfinal=etioclear]').click()")
    assert driver.execute_script("""
      const cards=[...document.querySelectorAll('.pf-etio-card')];
      return ['Fascioloides magna','Visna-maedi','Cryptococcus','Trueperella pyogenes','ENTV-2'].every(term=>cards.some(c=>c.textContent.includes(term)));
    """), "Expanded infectious pathways missing"
    assert driver.execute_script("""
      const c=[...document.querySelectorAll('.pf-etio-card')].find(c=>c.textContent.includes('Visna-maedi'));
      return !!c.querySelector('[data-pfinal="pathpractice:association%3Apub%3Apathogen-v1%3A028"]:not([disabled])');
    """), "Published question link unavailable"

    driver.execute_script("""
      const card=[...document.querySelectorAll('.pf-etio-card')].find(c=>c.textContent.includes('Lawsonia intracellularis'));
      card.open=true;
      card.querySelector('[data-pfinal="pathpractice:association%3Alawsonia"]').click();
    """)
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal^=\"answer:\"]')"))
    # Every shuffled starting card must be an exact member of the linked Lawsonia set.
    lawsonia_prompts = {
        "Which findings support porcine proliferative enteropathy? Select all that apply.",
        "In proliferative enteropathy caused by Lawsonia intracellularis, where does the characteristic proliferative response originate?",
        "A growing pig has marked ileal crypt hyperplasia and thickened corrugated mucosa. Which disease mechanism best accounts for this pattern?",
        "A necropsy reveals markedly corrugated ileal mucosa with proliferation of immature crypt enterocytes. Which patient best matches the classic course association?",
    }
    actual_prompt = driver.find_element(By.CSS_SELECTOR, "#modalBody h3").text
    assert actual_prompt in lawsonia_prompts, f"Unexpected Lawsonia pathway question: {actual_prompt}"
    # Built-in etiology cards use the existing editor and retain their question identity.
    driver.execute_script("document.querySelector('[data-pfinal=edit]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('#pf-ed-prompt')"))
    assert driver.execute_script("return document.querySelector('#pf-ed-lecture').value==='62'")
    assert driver.execute_script("return !!document.querySelector('[data-pfinal=publish]')")
    driver.execute_script("document.querySelector('[data-pfinal=resume]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal^=\"answer:\"]')"))
    # Back returns to the originating filtered pathway, without replacing a question session.
    driver.execute_script("document.querySelector('[data-pfinal=contextback]').click()")
    wait.until(lambda _: "Etiology Pathways" in driver.find_element(By.ID,"modalBody").text)
    driver.execute_script("""
      document.querySelector('[data-pfinal-etio-search]').value='Lawsonia';
      document.querySelector('[data-pfinal=etiosearch]').click();
      const s=document.querySelector('[data-pfinal-etio-direction]');
      s.value='site';s.dispatchEvent(new Event('change',{bubbles:true}));
      const c=document.querySelector('[data-pathway-id=lawsonia]');
      c.open=true;c.querySelector('[data-pfinal^="pathpractice:association"]').click();
    """)
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal^=\"answer:\"]')"))
    driver.execute_script("""
      document.querySelector('[data-pfinal^="answer:"]').click();
      const submit=document.querySelector('[data-pfinal=submitmulti]');if(submit)submit.click();
    """)
    wait.until(lambda _: driver.execute_script("return !document.querySelector('[data-pfinal=next]').disabled"))
    driver.execute_script("document.querySelector('[data-pfinal=contextback]').click()")
    assert driver.execute_script("""
      return document.querySelector('[data-pfinal-etio-search]').value==='Lawsonia'
      && document.querySelector('[data-pfinal-etio-direction]').value==='site'
      && document.querySelector('[data-pathway-id=lawsonia]').open;
    """), "Pathway filters or open card lost on Back"
    driver.execute_script("document.querySelector('[data-pathway-id=lawsonia] [data-pfinal^=\"pathpractice:association\"]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal=next]')&&!document.querySelector('[data-pfinal=next]').disabled"))
    # Lawsonia now has four distinct linked questions instead of a single card.
    driver.execute_script("document.querySelector('[data-pfinal=next]').click()")
    for _ in range(3):
        wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal^=\"answer:\"]:not([disabled])')"))
        driver.execute_script("""document.querySelector('[data-pfinal^="answer:"]').click();const b=document.querySelector('[data-pfinal=submitmulti]');if(b)b.click();""")
        wait.until(lambda _: driver.execute_script("return !document.querySelector('[data-pfinal=next]').disabled"))
        driver.execute_script("document.querySelector('[data-pfinal=next]').click()")
    wait.until(lambda _: "Session complete" in driver.find_element(By.ID,"modalBody").text)
    driver.execute_script("document.querySelector('[data-pfinal=contextback]').click()")
    assert driver.execute_script("return document.querySelector('[data-pfinal-etio-search]').value==='Lawsonia'")
    driver.execute_script("document.querySelector('[data-pfinal=contextback]').click()")
    assert "General pathology final review" in driver.find_element(By.ID,"modalBody").text
    # Broader foundation topics must be visible and playable without replacing the seven-question review.
    assert driver.execute_script("""
      return ['injury','death','adaptation','accumulation','postmortem','hemostasis','hemodynamics','immunopathology','inflammation','repair','neoplasia','mixed'].every(k=>{
        const b=document.querySelector('[data-pfinal="gen:'+k+'"]');return b&&!b.disabled;
      });
    """), "Foundation topic routes or mixed review missing"

    driver.execute_script("window.VPQ_PATH_FINAL.open()")
    driver.execute_script("document.querySelector('[data-pfinal=ddhome]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pathdiff-case-style]')"))
    driver.execute_script("""const s=document.querySelector('[data-pathdiff-case-style]');s.value='staged';s.dispatchEvent(new Event('change',{bubbles:true}));""")
    assert driver.execute_script("""const actual=[...document.querySelectorAll('[data-pathdiff-open]')].map(b=>b.dataset.pathdiffOpen);const expected=window.VPQ_PATH_FINAL.stagedCaseIndex().map(c=>c.id);return actual.length===expected.length&&new Set(actual).size===expected.length&&expected.every(id=>actual.includes(id))&&['dd2:foal-lung','dd2:reasoning-bovine','dd2:reasoning-equine-cns','dd2:reasoning-cns-tumors','dd2:reasoning-clostridia'].every(id=>actual.includes(id));"""), "Staged case filter missing cases"
    driver.execute_script("""[...document.querySelectorAll('[data-pathdiff-open]')].find(b=>b.dataset.pathdiffOpen==='dd2:foal-lung').click()""")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal=zoom] img')"))
    wait.until(lambda _: driver.execute_script("const i=document.querySelector('[data-pfinal=zoom] img');return i.complete&&i.naturalWidth>0"))
    for _ in range(4):
        driver.execute_script("""const b=document.querySelector('[data-pfinal^="answer:"]');if(!b)throw Error('Missing case answer');b.click();const submit=document.querySelector('[data-pfinal=submitmulti]');if(submit)submit.click();""")
        wait.until(lambda _: driver.execute_script("const b=document.querySelector('[data-pfinal=next]');return b&&!b.disabled"))
        driver.execute_script("document.querySelector('[data-pfinal=next]').click()")
    assert "Session complete" in driver.find_element(By.ID,"modalBody").text
    assert driver.execute_script("return !!document.querySelector('[data-pfinal^=\"dd:\"]')"), "Next staged case missing"
    # Verify new reasoning mode without weakening the ordinary staged-case checks above.
    driver.execute_script("window.VPQ_PATH_FINAL.openStagedCase('reasoning-bovine')")
    for stage in range(5):
        wait.until(lambda _: driver.execute_script("""return !!document.querySelector('[data-pfinal^="answer:"]:not([disabled])')"""))
        driver.execute_script("""document.querySelector('[data-pfinal^="answer:"]').click()""")
        assert driver.execute_script("""return !document.querySelector('.pf-right,.pf-wrong,.pf-correct-summary')&&document.querySelector('[data-pfinal=next]').disabled"""), "Reasoning answer leaked or confidence not required"
        driver.execute_script("""document.querySelector('[data-pfinal="reasonconfidence:guess"]').click()""")
        assert driver.execute_script("""return !document.querySelector('[data-pfinal=next]').disabled&&!document.querySelector('.pf-correct-summary')"""), "Confidence did not unlock next stage"
        driver.execute_script("document.querySelector('[data-pfinal=next]').click()")
    assert "Diagnostic reasoning review" in driver.find_element(By.ID,"modalBody").text
    assert driver.execute_script("return document.querySelectorAll('.pf-correct-summary').length===5"), "Final reasoning feedback missing"
    # Correct guesses must remain eligible for a blind diagnostic retry.
    retry = driver.find_element(By.CSS_SELECTOR, '[data-pfinal="remed:reasoning"]')
    assert retry.is_enabled(), "Weak reasoning retry not available"
    retry.click()
    wait.until(lambda _: driver.execute_script("""return !!document.querySelector('[data-pfinal^="answer:"]:not([disabled])')"""))
    driver.execute_script("""document.querySelector('[data-pfinal^="answer:"]').click();const submit=document.querySelector('[data-pfinal=submitmulti]');if(submit)submit.click()""")
    assert driver.execute_script("""return !document.querySelector('.pf-right,.pf-wrong,.pf-correct-summary')&&document.querySelector('[data-pfinal=next]').disabled"""), "Adaptive retry revealed feedback before confidence"
    driver.execute_script("""document.querySelector('[data-pfinal="reasonconfidence:guess"]').click()""")
    assert driver.execute_script("""return !document.querySelector('[data-pfinal=next]').disabled"""), "Adaptive confidence did not unlock next stage"
    # Exercise actual Visual Study Guides route and its visible Back control.
    driver.execute_script("window.VPQ_PATH_FINAL.open();document.querySelector('[data-pfinal=visual]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('.pf-visual-card')"))
    driver.execute_script("""
      const cards=[...document.querySelectorAll('.pf-visual-card')];
      cards.forEach((c,i)=>c.open=i===0);
      const button=cards[0].querySelector('button:not([disabled])');
      if(!button)throw Error('No practice route');
      button.click();
    """)
    wait.until(lambda _: driver.execute_script("""return !!document.querySelector('[data-pfinal^="answer:"]')"""))
    back=driver.find_element(By.CSS_SELECTOR,".pf-context-back")
    assert back.is_displayed() and "Visual study guides" in back.text
    back.click()
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('.pf-visual-card')"))
    assert driver.execute_script("return [...document.querySelectorAll('.pf-visual-card')].every((c,i)=>c.open===(i===0))"), "Visual guide expansion state lost"
    driver.execute_script("document.querySelector('[data-pfinal=contextback]').click()")
    driver.execute_script("window.VPQ_PATH_FINAL.open()")
    # Test owner draft editor with blank slots and multi-answer remapping, without publishing.
    driver.execute_script("window.VPQ_PATH_FINAL.open()")
    driver.execute_script("document.querySelector('[data-pfinal=new]').click()")
    wait.until(lambda _: driver.execute_script("return document.querySelectorAll('[data-pf-choice]').length===6"))
    driver.execute_script("""document.querySelector('#pf-ed-prompt').value='QA pathology draft';document.querySelector('#pf-ed-source').value='QA only';const c=document.querySelectorAll('[data-pf-choice]');c[0].value='First';c[2].value='Third';c[4].value='Fifth';document.querySelector('#pf-ed-multi').click();const k=document.querySelectorAll('[data-pf-key]');k[0].checked=false;k[2].checked=true;k[4].checked=true;document.querySelector('[data-pfinal=draft]').click()""")
    assert "Private draft saved" in driver.find_element(By.ID,"pf-ed-status").text
    assert driver.execute_script("""const d=Object.values(JSON.parse(localStorage.getItem('vpq-path-final-drafts-v1'))).find(q=>q.prompt==='QA pathology draft');return JSON.stringify(d.options)==='["First","Third","Fifth"]'&&JSON.stringify(d.correctIndices)==='[1,2]'"""), "Draft answer remapping failed"
    driver.execute_script("document.querySelector('[data-pfinal=home]').click();document.querySelector('[data-pfinal=drafts]').click()")
    driver.execute_script("document.querySelector('[data-pfinal^=\"draftopen:\"]').click()")
    assert driver.execute_script("return document.querySelector('#pf-ed-multi').checked&&document.querySelectorAll('[data-pf-key]:checked').length===2"), "Select-all draft did not reopen"
    # The cited source figure is still unverified. A related specimen remains
    # visible for study but must not make this imported question scoreable.
    driver.execute_script("window.VPQ_PATH_MCQ_CENTER.open(undefined, '67')")
    selector = '[data-pathmcq-openone="l67-upload-031"]'
    while not driver.find_elements(By.CSS_SELECTOR, selector):
        more = driver.find_element(By.CSS_SELECTOR, '[data-pathmcq-page="1"]')
        assert more.is_enabled(), "Unverified reference question missing"
        driver.execute_script("arguments[0].click()", more)
    driver.execute_script("document.querySelector(arguments[0]).click()", selector)
    assert driver.execute_script("""
      const choices = [...document.querySelectorAll('[data-pathmcq-answer]')];
      return choices.length > 1 && choices.every(choice => choice.disabled) &&
        !!document.querySelector('#modalBody img[src$="/csf-flow.jpg"]');
    """), "Unverified source figure was scoreable or its reference photo disappeared"
    driver.execute_script("""
      const answer = document.querySelector('[data-pathmcq-answer]');
      answer.dispatchEvent(new MouseEvent('click', {bubbles: true}));
    """)
    assert not driver.execute_script(
        "return !!document.querySelector('[data-pathmcq-next]')"
    ), "Unverified figure question was scored"
    driver.execute_script("window.VPQ_PATH_MCQ_CENTER.open(undefined, '67')")
    driver.execute_script("""
      document.querySelector('[data-pathmcq-openone="l67-upload-010"]').click();
    """)
    assert driver.execute_script("""
      const choices = [...document.querySelectorAll('[data-pathmcq-answer]')];
      return choices.length > 1 && choices.every(choice => !choice.disabled) &&
        !!document.querySelector('#modalBody img[src$="/paired-transverse-sections.jpg"]');
    """), "Verified slide figure did not enter scored practice"
    driver.execute_script("document.querySelector('[data-pathmcq-answer]').click()")
    assert driver.execute_script(
        "return !!document.querySelector('[data-pathmcq-next]')"
    ), "Verified figure question did not advance"
    # Repeated input on an answered step must not submit the following step.
    driver.execute_script("window.VPQ_PATH_EXAM2_UNIT.open(24)")
    driver.execute_script("""
      const first = [...document.querySelectorAll('[data-vpqp2^="case-"]')]
        .find(button => button.textContent.includes('#1 · Bovine trachea'));
      first.click();
    """)
    wait.until(lambda _: driver.execute_script("""
      const img = document.querySelector('#modalBody figure img');
      return img?.alt === 'Bovine tracheal mucosa' && img.complete && img.naturalWidth > 0;
    """))
    driver.execute_script("""
      document.querySelector('[data-vpqp2-step]:enabled').click();
      document.querySelector('[data-vpqp2-step]:disabled')
        .dispatchEvent(new MouseEvent('click', {bubbles: true}));
    """)
    assert not driver.find_elements(By.CSS_SELECTOR, '[data-vpqp2=ckey]')
    driver.execute_script("document.querySelector('[data-vpqp2-step]:enabled').click()")
    assert driver.find_elements(By.CSS_SELECTOR, '[data-vpqp2=ckey]')
    figure_sets = (
        (31, "Urinary practice packet", ["urinary-packet-1"]),
        (32, "Urinary practice packet", ["urinary-packet-2"]),
        (33, "Urinary practice packet", [f"urinary-packet-{n}" for n in (3, 4, 6, 7)]),
        (61, "GI practice packet", ["gi-practice-case-1", "gi-practice-case-5"]),
        (65, "GI practice packet", ["gi-practice-case-2"]),
        (68, "Lecture 68, slide", [f"l68-upload-{n:03}" for n in (1, 8, 26, 30, 79, 84, 87)]),
        (69, "Lecture 69, slide", [f"l69-upload-{n:03}" for n in (4, 16, 22, 58, 73, 75)]),
    )
    for lecture, caption, ids in figure_sets:
        driver.execute_script("window.VPQ_PATH_MCQ_CENTER.coverage()")
        driver.execute_script("document.querySelector(arguments[0]).click()", f'[data-pathmcq-learn="{lecture}"]')
        # Validate the actual lecture and each distinct source association, not
        # the number of caption nodes (one image can carry multiple credits).
        try:
            wait.until(lambda _: driver.execute_script("""
              const title = document.querySelector('#modalTitle')?.textContent || '';
              return new RegExp('L' + arguments[0] + '\\\\b').test(title);
            """, lecture))
            expected_figures = driver.execute_script("""
              const questions = window.VPQ_PATH_MCQ_CENTER.collect(String(arguments[0]));
              return arguments[1].map(id => {
                const q = questions.find(x => x.stableID === id);
                return q ? {id, url: q.courseReferenceImage, caption: q.figureCaption,
                            verified: q.verifiedImage === true} : {id};
              });
            """, lecture, ids)
            assert all(q.get("url") and q.get("caption") and q.get("verified")
                       for q in expected_figures), expected_figures
            assert all(caption in q["caption"] for q in expected_figures), expected_figures
            wait.until(lambda _: driver.execute_script("""
              const figures = [...document.querySelectorAll('#modalBody figure')];
              return arguments[0].every(q => figures.some(f => {
                const img = f.querySelector('img'), cap = f.querySelector('figcaption');
                return img && cap &&
                  new URL(img.getAttribute('src'), document.baseURI).href ===
                  new URL(q.url, document.baseURI).href &&
                  cap.textContent.includes(q.caption);
              }));
            """, expected_figures))
        except Exception:
            print("Lecture verification failure:", lecture, driver.execute_script("""
              return {title: document.querySelector('#modalTitle')?.textContent,
                      captions: [...document.querySelectorAll('#modalBody figcaption')].map(c=>c.textContent),
                      sectionCount: window.VPQ_PATH_LECTURE_LEARN?.[String(arguments[0])]?.sections?.length};
            """, lecture), flush=True)
            print("Browser logs:", driver.get_log("browser"), flush=True)
            shot("pathology-lecture-" + str(lecture) + "-failure")
            raise
        for question_id in ids:
            driver.execute_script("window.VPQ_PATH_MCQ_CENTER.open(undefined, arguments[0])", str(lecture))
            selector = f'[data-pathmcq-openone="{question_id}"]'
            while not driver.find_elements(By.CSS_SELECTOR, selector):
                more = driver.find_element(By.CSS_SELECTOR, '[data-pathmcq-page="1"]')
                assert more.is_enabled(), f"Missing question {question_id}"
                driver.execute_script("arguments[0].click()", more)
            driver.execute_script("document.querySelector(arguments[0]).click()", selector)
            wait.until(lambda _: driver.execute_script("const i=document.querySelector('#modalBody img');return i?.complete && i.naturalWidth > 0"))
            driver.execute_script("document.querySelector('[data-pathmcq-answer]').click()")
            feedback = driver.find_element(By.CLASS_NAME, "pmcq-feedback").text
            assert caption.split(",")[0] in feedback and "source-checked explanation is still needed" not in feedback
    for lecture, heading in ((8, "Cell Accumulations"), (9, "Morphologic vs Etiologic Diagnosis")):
        driver.execute_script("""
          window.VPQ_PATH_MCQ_CENTER.coverage();
          document.querySelector('[data-pathmcq-learn="' + arguments[0] + '"]').click();
        """, lecture)
        wait.until(lambda _: heading in driver.find_element(By.ID, "modalBody").text)
        assert driver.execute_script("""
          return !!document.querySelector('[data-pathfound-visual="' + arguments[0] + '"]');
        """, lecture), "Foundations lesson lost its visual practice link"
    driver.execute_script("""
      window.VPQ_PATH_MCQ_CENTER.open(undefined, '60');
      document.querySelector('[data-pathmcq-openone="gi6-l60-ascites-pressure"]').click();
    """)
    wait.until(lambda _: driver.execute_script("""
      const photo = document.querySelector('#modalBody img[src$="/ascites-dog.jpg"]');
      return photo?.complete && photo.naturalWidth > 0;
    """))
    driver.execute_script("""
      [...document.querySelectorAll('[data-pathmcq-answer]')].find(
        button => button.textContent.includes('Increased hydrostatic pressure')
      ).click();
    """)
    assert "Systemic venous congestion" in driver.find_element(By.ID, "modalBody").text
    assert driver.execute_script("""
      return window.VPQ_PATH_EXAM6_INDEX_LINKS.links(
        '60', 'Ascites, fat necrosis and peritonitis'
      ).some(link => link.title === 'Peritonitis');
    """), "Lecture 60 peritoneal objective lost its atlas link"
    driver.execute_script("window.VPQ_NECROPSY_HANDBOOK.openLecture('62')")
    wait.until(lambda _: driver.execute_script("""
      const slot=document.querySelector('[data-np-specimen-photos="vpq-gi-l62-section-10"]');
      if (!slot) return false;
      slot.closest('details').open=true;
      const photos=[...slot.querySelectorAll('figure img')];
      return photos.length >= 2 && photos.every(img=>img.complete && img.naturalWidth>0);
    """))
    driver.execute_script("document.querySelector('#closeModal').click()")
    driver.execute_script("window.VPQ_NECROPSY_HANDBOOK.openLecture('53')")
    for section, filenames in ((0, ["stenosis-practice-slide-5.jpg"]),
                               (1, ["shunts-volume-overload.jpg", "stenosis-pressure-overload.jpg", "septal-defects-practice-slide-4.jpg"])):
        wait.until(lambda _: driver.execute_script("""
          const slot = document.querySelector('[data-np-specimen-photos="vpq-path-l53-section-' + arguments[0] + '"]');
          if (!slot) return false;
          slot.closest('details').open = true;
          const images = [...slot.querySelectorAll('img')];
          for (const image of images) image.loading = 'eager';
          return images.length === arguments[1].length && images.every((image, index) =>
            image.src.endsWith('/' + arguments[1][index]) && image.complete && image.naturalWidth > 0);
        """, section, filenames))
    driver.execute_script("window.VPQ_NECROPSY_HANDBOOK.openLecture('33')")
    wait.until(lambda _: driver.execute_script("""
      const slot = document.querySelector('[data-np-photo-lecture="33"][data-np-photo-title="hydronephrosis"]');
      if (!slot) return false;
      slot.closest('details').open = true;
      const images = [...slot.querySelectorAll('img')];
      for (const image of images) image.loading = 'eager';
      return images.length === 4 && images.every(image => image.complete && image.naturalWidth > 0);
    """))
    # Course coverage includes lectures outside the final. Exercise each Learn First button.
    missing = driver.execute_script(r"""
      const missing = [];
      for (let number = 1; number <= 79; number++) {
        window.VPQ_PATH_MCQ_CENTER.coverage();
        const link = document.querySelector('[data-pathmcq-learn="' + number + '"]');
        if (link) link.click();
        const title = document.querySelector('#modalTitle')?.textContent || '';
        const matches = title.match(/(?:L|· )(\d+) ·/);
        if (!link || Number(matches?.[1]) !== number || !document.querySelector('#modalBody details')) {
          missing.push(number);
        }
      }
      return missing;
    """)
    assert not missing, f"Learn First did not reach the numbered lesson for {missing}"
    print("Pathology activity navigation, case filter, image loading and progression passed")
finally:
    driver.quit()
