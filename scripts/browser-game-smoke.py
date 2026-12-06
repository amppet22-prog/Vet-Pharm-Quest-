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
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('#roomnav button[data-room=study]')"))
    shot("reception")
    assert driver.execute_script("return !!document.querySelector('#interactBtn')"), "Interact (E) control missing"
    driver.execute_script("window.VPQ_CLINIC_ACTION('queue')")
    wait.until(lambda _: not driver.execute_script("return document.querySelector('#modalWrap').classList.contains('hidden')"))
    shot("reception-start-activity")
    driver.execute_script("document.querySelector('#closeModal').click()")
    travel("study")
    wait.until(lambda _: room() == "study")
    shot("student-lounge")
    start = driver.execute_script("return document.querySelector('#avatarSprite').getBoundingClientRect().left")
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keydown',{key:'d',bubbles:true}));")
    time.sleep(0.45)
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keyup',{key:'d',bubbles:true}));")
    time.sleep(0.1)
    end = driver.execute_script("return document.querySelector('#avatarSprite').getBoundingClientRect().left")
    assert end > start + 3, f"Horizontal keyboard movement failed: {start} -> {end}"
    before_depth = driver.execute_script("return window.VPQ_HOSPITAL_DEPTH?.getDepth?.()")
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keydown',{key:'w',bubbles:true}));")
    time.sleep(0.35)
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keyup',{key:'w',bubbles:true}));")
    time.sleep(0.1)
    after_depth = driver.execute_script("return window.VPQ_HOSPITAL_DEPTH?.getDepth?.()")
    assert before_depth is not None and after_depth is not None and abs(after_depth-before_depth)>0.01, f"Depth movement failed: {before_depth} -> {after_depth}"
    # Touch-accessible depth controls are functional, not decorative buttons.
    assert driver.execute_script("return !!document.querySelector('#depthBackBtn') && !!document.querySelector('#depthFrontBtn')"), "Depth control buttons absent"
    driver.execute_script("document.querySelector('#controlHelpBtn').click()")
    wait.until(lambda _: "Moving around the clinic" in driver.find_element(By.ID, "modalTitle").text)
    driver.execute_script("document.querySelector('#closeModal').click()")
    wait.until(lambda _: driver.execute_script("return document.querySelector('#modalWrap').classList.contains('hidden')"))
    assert driver.execute_script("return !!document.querySelector('#vpqLoungeHotspots [data-vpqstudyaction=masterDiseaseLibrary]')"), "Lounge library hotspot missing"
    # Opening a modal cancels an active direction; closing it must not move the avatar.
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keydown',{key:'d',bubbles:true}));")
    time.sleep(0.15)
    driver.execute_script("document.querySelector('#controlHelpBtn').click()")
    driver.execute_script("document.querySelector('#closeModal').click()")
    # Inspect the game-controlled coordinate, not the animated bounding box; idle
    # character art can shift its rectangle without a movement command.
    position_after = driver.execute_script("return document.querySelector('#avatarSprite').style.left")
    time.sleep(0.35)
    position_later = driver.execute_script("return document.querySelector('#avatarSprite').style.left")
    assert position_later == position_after, f"Avatar kept walking after closing a modal: {position_after} -> {position_later}"
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keyup',{key:'d',bubbles:true}));")
    driver.execute_script("document.querySelector('#vpqLoungeHotspots [data-vpqstudyaction=masterDiseaseLibrary]').click()")
    wait.until(lambda _: not driver.execute_script("return document.querySelector('#modalWrap').classList.contains('hidden')"))
    driver.execute_script("document.querySelector('#closeModal').click()")
    # Native Royal Arcade replaces the retired iframe launcher.
    assert driver.execute_script("return !!document.querySelector('#vpqLoungeHotspots [data-vpqstudyaction=pharmArcade]')"), "Arcade cabinet has incorrect route"
    driver.execute_script("document.querySelector('#vpqLoungeHotspots [data-vpqstudyaction=pharmArcade]').click()")
    wait.until(lambda _: room() == "royalArcade")
    wait.until(lambda _: driver.execute_script("return document.querySelector('.vpqRoyalArt')?.naturalWidth > 0"))
    shot("royal-arcade")
    driver.execute_script("document.querySelector('[data-royal-station=training]').click()")
    wait.until(lambda _: driver.execute_script("return document.querySelectorAll('[data-royal-launch]').length >= 7"))
    for key in ("bug", "viral", "fungal", "path", "renal", "pharma", "glucose"):
        driver.execute_script("document.querySelector('[data-royal-launch='+arguments[0]+']').click()", key)
        wait.until(lambda _: driver.execute_script("return document.querySelector('.vpqCombatSprite')?.naturalWidth > 0"))
        driver.execute_script("document.querySelector('[data-arcade-event=style][data-style=wave]').click()")
        assert driver.execute_script("return document.querySelector('.vpqCombatArena').dataset.style === 'wave'")
        for step in range(driver.execute_script("return window.VPQArcadePilots[arguments[0]].questions.length", key)):
            driver.execute_script("document.querySelector('[data-arcade-event=answer]').click()")
            wait.until(lambda _: driver.execute_script("return !!document.querySelector('.vpqCombatDamage')"))
            if key == "bug" and step == 0:
                shot("lounge-arcade-drug-match")
            driver.execute_script("document.querySelector('[data-arcade-event=next]').click()")
        wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-arcade-event=target]')"))
        driver.execute_script("document.querySelector('[data-arcade-event=target]').click()")
        assert driver.execute_script("return !!document.querySelector('.vpqTargetExercise [role=status]')")
        driver.execute_script("document.querySelector('[data-arcade-event=exit]').click()")
        driver.execute_script("document.querySelector('[data-royal-station=training]').click()")
    # Validate every mechanism scenario and diagram, including the newer staged encounters.
    assert driver.execute_script("""const a=window.VPQMechanismBattles,fx=window.VPQArcadeEffects,b=window.VPQArcadeBosses;
        return a.drugs.length>=32 && a.scenarios.length>=31 &&
        new Set(a.scenarios.map(s=>s.id)).size===a.scenarios.length &&
        a.scenarios.every(s=>b.get(s.boss)&&['Basic','Applied','Advanced'].includes(s.difficulty)&&
          s.allowed.length>0 && s.allowed.every(id=>{const d=a.drugs.find(x=>x.id===id);return d&&s.options.includes(id)&&a.resolve(s,id,d.target).damage>0&&fx.get(d.effect)}) &&
          s.options.every(id=>a.drugs.some(d=>d.id===id)) &&
          (!s.stages||(s.stages.length===s.allowed.length&&new Set(s.stages.map(t=>t.drug)).size===s.allowed.length&&s.stages.every(t=>s.allowed.includes(t.drug)&&t.prompt))))"""), "Mechanism content validation failed"
    assert driver.execute_script("""const a=window.VPQMechanismBattles,s=a.scenarios.find(s=>s.id==='steroid-risk');
        return a.resolve(s,'nsaid','Cyclooxygenase').status==='Clinical safety block' &&
          a.resolve(a.scenarios.find(s=>s.id==='mr'),'penicillin','PBP / peptidoglycan cross-linking').damage===0 &&
          a.resolve(s,'local','Cyclooxygenase').damage===0"""), "Mechanism safety/resistance/target checks failed"
    driver.execute_script("document.querySelector('[data-royal-difficulty=Advanced]').click()")
    assert driver.execute_script("""return [...document.querySelectorAll('[data-royal-mechanism]')].length>0 &&
        [...document.querySelectorAll('[data-royal-mechanism]')].every(b=>window.VPQMechanismBattles.scenarios.find(s=>s.id===b.dataset.royalMechanism).difficulty==='Advanced')"""), "Mechanism difficulty filter failed"
    driver.execute_script("document.querySelector('[data-royal-mechanism=dual-folate]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('.vpqStageObjective')"))
    assert driver.execute_script("return !!document.querySelector('.modalhead .vpqArcadeHeaderHelp') && !document.querySelector('#modalBody .vpqArcadeHelp')"), "Help not in modal header"
    def mechanism_attack(drug):
        driver.execute_script("document.querySelector('[data-vpq-mech=drug][data-value='+arguments[0]+']').click()", drug)
        assert driver.execute_script("return !document.querySelector('.vpqTargetRegion')"), "Targets revealed before drug confirmation"
        driver.execute_script("document.querySelector('[data-vpq-mech=confirm-drug]').click()")
        wait.until(lambda _: driver.execute_script("return document.querySelectorAll('.vpqTargetRegion').length>1"))
        driver.execute_script("""const d=window.VPQMechanismBattles.drugs.find(x=>x.id===arguments[0]);
            const m=[...document.querySelectorAll('.vpqTargetRegion')].find(b=>b.dataset.value===d.target);
            if(m.getBoundingClientRect().width<40)throw Error('Target marker too small');
            m.click()""", drug)
        assert driver.execute_script("return !document.querySelector('[data-vpq-mech=launch]').disabled")
        driver.execute_script("document.querySelector('[data-vpq-mech=launch]').click()")
    driver.execute_script("document.querySelector('[data-vpq-mech=style][data-value=precision]').click()")
    mechanism_attack("trim")
    assert driver.execute_script("return getComputedStyle(document.querySelector('.vpqCombatProjectile')).animationName==='vpqBoltTravel'"), "Precision visual missing"
    assert driver.execute_script("return document.querySelector('[data-grade=incorrect]').textContent.includes('learning stage')"), "Ordered stage accepted out-of-order attack"
    driver.execute_script("document.querySelector('[data-vpq-mech=next]').click()")
    driver.execute_script("document.querySelector('[data-vpq-mech=style][data-value=burst]').click()")
    mechanism_attack("sulfa")
    assert driver.execute_script("return getComputedStyle(document.querySelector('.vpqCombatProjectile')).animationName==='vpqOrbTravel'"), "Burst visual missing"
    assert driver.execute_script("return !!document.querySelector('.vpqMechanismDiagram') && document.querySelector('.vpqMechanismTier').textContent.includes('Stage 2')"), "First mechanism stage did not advance"
    driver.execute_script("document.querySelector('[data-vpq-mech=next]').click()")
    assert driver.execute_script("return document.querySelector('[data-vpq-mech=drug][data-value=sulfa]').disabled"), "Successful attack reusable"
    driver.execute_script("document.querySelector('[data-vpq-mech=style][data-value=wave]').click()")
    mechanism_attack("trim")
    assert driver.execute_script("return getComputedStyle(document.querySelector('.vpqCombatProjectile')).animationName==='vpqRipple'"), "Pulse visual missing"
    assert driver.execute_script("return document.querySelector('.vpqCombatArena').dataset.effect==='victory' && !!document.querySelector('[data-vpq-mech=next-boss]')"), "Mechanism victory/navigation missing"
    driver.execute_script("document.querySelector('[data-vpq-mech=menu]').click()")
    driver.execute_script("document.querySelector('[data-royal-difficulty=All]').click()")
    driver.execute_script("document.querySelector('#closeModal').click()")
    # Cover the new cabinets, first-mastery rewards and owner draft lifecycle.
    driver.execute_script("document.querySelector('[data-royal-station=match]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-dm=start]')"))
    # Help must float below the compact header for paragraph-based instructions.
    assert driver.execute_script("""const h=document.querySelector('.modalhead'),t=document.querySelector('#modalTitle'),d=h.querySelector('.vpqArcadeHeaderHelp');
        const before=h.getBoundingClientRect().height;d.open=true;
        const panel=d.querySelector('.vpqArcadeHelpPopover'),r=panel.getBoundingClientRect(),after=h.getBoundingClientRect().height;
        const ok=getComputedStyle(panel).position==='absolute'&&Math.abs(after-before)<2&&t.getBoundingClientRect().width>70&&r.height>0&&r.width>100;
        d.open=false;return ok"""), "Arcade help expands or compresses modal header"

    driver.execute_script("document.querySelector('[data-dm=mode][data-value=group]').click()")
    driver.execute_script("document.querySelector('[data-dm=size][data-value=\"5\"]').click()")
    driver.execute_script("document.querySelector('[data-dm=start]').click()")
    for _ in range(5):
        before_xp = int(driver.find_element(By.ID, "xp").get_attribute("textContent"))
        driver.execute_script("""const q=document.querySelector('.vpqQuestionPrompt').textContent;const d=window.VPQDrugMatchContent.drugs.find(d=>q==='Which drug class contains '+d.name+'?');if(!d)throw Error(q);
            const b=[...document.querySelectorAll('[data-dm=answer]')].find(b=>b.textContent.slice(3)===d.group);b.click()""")
        assert int(driver.find_element(By.ID, "xp").get_attribute("textContent")) == before_xp+5, "Drug Match first mastery reward failed"
        driver.execute_script("document.querySelector('[data-dm=advance]').click()")
    assert "5 / 5 correct" in driver.find_element(By.ID,"modalBody").text
    shot("drug-match-results")
    driver.execute_script("document.querySelector('[data-dm=exit]').click()")
    # Drug Match alternate formats: exercise actual loaded modal before unrelated studio checks.
    driver.execute_script("document.querySelector('[data-royal-station=match]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-dm=format][data-value=tiles]')"))
    driver.execute_script("document.querySelector('[data-dm=format][data-value=tiles]').click();document.querySelector('[data-dm=mode][data-value=group]').click();document.querySelector('[data-dm=size][data-value=\"5\"]').click();document.querySelector('[data-dm=start]').click()")
    for board in range(2):
        while driver.execute_script("return !!document.querySelector('[data-dm=tile][data-side-name=drug]')"):
            driver.execute_script("""const d=document.querySelector('[data-dm=tile][data-side-name=drug]');
                const profile=window.VPQDrugMatchContent.drugs.find(x=>x.name===d.textContent);
                const a=[...document.querySelectorAll('[data-dm=tile][data-side-name=answer]')].find(x=>x.textContent===profile.group);
                if(!a)throw Error('No valid matching tile');const idx=a.dataset.index;d.click();
                document.querySelector('[data-dm=tile][data-side-name=answer][data-index="'+idx+'"]').click()""")
        assert driver.execute_script("return !!document.querySelector('[data-dm=tile-next]')"), "Tile board did not complete"
        driver.execute_script("document.querySelector('[data-dm=tile-next]').click()")
    assert "5 / 5 correct" in driver.find_element(By.ID,"modalBody").text
    driver.execute_script("document.querySelector('[data-dm=exit]').click();document.querySelector('[data-royal-station=match]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-dm=format][data-value=table]')"))
    driver.execute_script("document.querySelector('[data-dm=format][data-value=table]').click();document.querySelector('[data-dm=mode][data-value=group]').click();document.querySelector('[data-dm=size][data-value=\"5\"]').click();document.querySelector('[data-dm=start]').click()")
    for board in range(2):
        driver.execute_script("""for(const row of document.querySelectorAll('.vpqDMRow')){
            const d=window.VPQDrugMatchContent.drugs.find(x=>x.name===row.querySelector('strong').textContent);
            const s=row.querySelector('select');s.value=[...s.options].find(o=>o.textContent===d.group).value;
            s.dispatchEvent(new Event('change',{bubbles:true}));}document.querySelector('[data-dm=table-check]').click()""")
        driver.execute_script("document.querySelector('[data-dm=table-next]').click()")
    assert "5 / 5 correct" in driver.find_element(By.ID,"modalBody").text
    print("Drug Match MCQ, tiles and table browser checks passed", flush=True)
    driver.execute_script("document.querySelector('[data-dm=exit]').click()")
    for cabinet in ("imaging","anatomy","outbreak"):
        driver.execute_script("document.querySelector('[data-royal-station='+arguments[0]+']').click()",cabinet)
        wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-cabinet-game=start]')"))
        driver.execute_script("document.querySelector('[data-cabinet-game=size][data-value=\"5\"]').click()")
        driver.execute_script("document.querySelector('[data-cabinet-game=start]').click()")
        for _ in range(5):
            driver.execute_script("""const prompt=document.querySelector('.vpqQuestionPrompt').textContent;const q=window.VPQCabinetContent[arguments[0]].find(q=>q.prompt===prompt);const correct=q.choices.find(c=>c.correct).text;[...document.querySelectorAll('[data-cabinet-game=answer]')].find(b=>b.textContent.slice(3)===correct).click()""",cabinet)
            assert driver.execute_script("return document.querySelectorAll('.vpqFeedbackItem').length===4"), "Individual rationales missing"
            driver.execute_script("document.querySelector('[data-cabinet-game=advance]').click()")
        assert "5 / 5 correct" in driver.find_element(By.ID,"modalBody").text
        driver.execute_script("document.querySelector('[data-cabinet-game=exit]').click()")
    driver.execute_script("document.querySelector('[data-royal-station=gallery]').click()")
    wait.until(lambda _: "Arcade mastery collection" in driver.find_element(By.ID,"modalBody").text)
    shot("arcade-mastery-gallery")
    driver.execute_script("document.querySelector('#closeModal').click()")
    driver.execute_script("document.querySelector('[data-royal-station=studio]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-studio=edit]')"))
    driver.execute_script("document.querySelector('[data-studio=edit]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-studio=save]') && !!document.querySelector('[data-studio-field=prompt],[data-studio-field=name],[data-studio-field=title]')"))
    driver.execute_script("document.querySelector('[data-studio-field=prompt],[data-studio-field=name],[data-studio-field=title]').value+=' QA draft';document.querySelector('[data-studio=save]').click()")
    assert "Draft saved" in driver.find_element(By.CSS_SELECTOR,"[data-studio-status]").text
    driver.execute_script("document.querySelector('[data-studio=back]').click()")
    assert "QA draft" in driver.find_element(By.ID,"modalBody").text
    driver.execute_script("document.querySelector('[data-studio=edit]').click()")
    driver.execute_script("document.querySelector('[data-studio=discard]').click()")
    driver.switch_to.alert.accept()
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-studio=edit]')"))
    assert "QA draft" not in driver.find_element(By.ID,"modalBody").text
    driver.execute_script("document.querySelector('[data-studio=exit]').click()")
    driver.execute_script("document.querySelector('[data-royal-station=exit]').click()")
    wait.until(lambda _: room() == "study")

    travel("treatment")
    shot("treatment-ward")
    for action in ("unifiedPatientRecords", "advancedPatientJourney", "hospitalAdjust", "hospitalMonitor", "treatmentDiagnostics", "microscopeDetective"):
        assert driver.execute_script("return !!document.querySelector('#vpq25Hotspots [data-vpq25act=' + arguments[0] + ']')", action), "Missing treatment hitbox for " + action
    travel("imaging")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('#vpq25Hotspots [data-vpq25act=imagingMRI]')"))
    assert driver.execute_script("return !!document.querySelector('#vpq25Hotspots [data-vpq25act=imagingCT]')"), "CT hotspot missing"
    shot("imaging-suite")
    travel("necropsy")
    shot("necropsy-lab")
    # Exercise the actual patient-case renderer, not merely the room art.
    wait.until(lambda _: driver.execute_script("return !!window.VPQ_NECROPSY_DIFFERENTIAL_LAB?.openCase"))
    driver.execute_script("""const lab=window.VPQ_NECROPSY_DIFFERENTIAL_LAB;
        const c=lab.cases.find(x=>String(x.lecture)==='75'&&x.sourceType!=='SBA');
        if(!c)throw Error('Lecture 75 patient missing');lab.openCase(c.id)""")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('#modalBody [data-pathdiff-case-star]')"))
    assert driver.execute_script("""const b=document.querySelector('#modalBody [data-pathdiff-case-star]');return b.getBoundingClientRect().height>0&&b.closest('.buttonrow')!==null"""), "Review star missing from patient toolbar"
    driver.execute_script("document.querySelector('#modalBody [data-pathdiff-case-star]').click()")
    assert driver.execute_script("return document.querySelector('#modalBody [data-pathdiff-case-star]').getAttribute('aria-pressed')==='true'"), "Review star did not toggle"
    driver.execute_script("document.querySelector('#modalBody [data-pathdiff-list]').click()")
    driver.execute_script("document.querySelector('#modalBody [data-pathdiff-starred-only]').click()")
    assert driver.execute_script("return document.querySelectorAll('#modalBody [data-pathdiff-open]').length===1"), "Starred case filter failed"
    shot("pathology-starred-cases")
    driver.execute_script("document.querySelector('#modalBody [data-pathdiff-case-star]').click()")
    assert driver.execute_script("return document.querySelectorAll('#modalBody [data-pathdiff-open]').length===0"), "Unstar did not remove case"
    driver.execute_script("document.querySelector('#closeModal').click()")
    # Test actual Final Mode destinations and the unified staged case renderer.
    driver.execute_script("window.VPQ_PATH_FINAL.open()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal=pathhome]')"))
    for action, expected in (("visual","Visual Study Guides"),("minihome","Lecture Mini-Exams"),("pathhome","Pathogen mastery"),("sharedphotos","Shared pathology photograph library"),("comparehome","Comparative visual practice"),("mockhome","Final exam rehearsal"),("remedhome","Adaptive remediation"),("recaphome","Course review"),("inventory","Lecture knowledge inventory")):
        driver.execute_script("document.querySelector('[data-pfinal='+arguments[0]+']').click()",action)
        wait.until(lambda _: expected.lower() in driver.find_element(By.ID,"modalBody").text.lower())
        driver.execute_script("document.querySelector('[data-pfinal=home]').click()")
    driver.execute_script("document.querySelector('[data-pfinal=ddhome]').click()")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pathdiff-case-style]')"))
    driver.execute_script("""const s=document.querySelector('[data-pathdiff-case-style]');s.value='staged';s.dispatchEvent(new Event('change',{bubbles:true}));""")
    assert driver.execute_script("return document.querySelectorAll('[data-pathdiff-open]').length===14"), "Staged case filter missing cases"
    driver.execute_script("""[...document.querySelectorAll('[data-pathdiff-open]')].find(b=>b.dataset.pathdiffOpen==='dd2:foal-lung').click()""")
    wait.until(lambda _: driver.execute_script("return !!document.querySelector('[data-pfinal=zoom] img')"))
    wait.until(lambda _: driver.execute_script("const i=document.querySelector('[data-pfinal=zoom] img');return i.complete&&i.naturalWidth>0"))
    for _ in range(4):
        driver.execute_script("""const b=document.querySelector('[data-pfinal^="answer:"]');if(!b)throw Error('Missing case answer');b.click();const submit=document.querySelector('[data-pfinal=submitmulti]');if(submit)submit.click();""")
        wait.until(lambda _: driver.execute_script("const b=document.querySelector('[data-pfinal=next]');return b&&!b.disabled"))
        driver.execute_script("document.querySelector('[data-pfinal=next]').click()")
    assert "Session complete" in driver.find_element(By.ID,"modalBody").text
    assert driver.execute_script("return !!document.querySelector('[data-pfinal^=\"dd:\"]')"), "Next staged case missing"
    driver.execute_script("document.querySelector('#closeModal').click()")
    travel("surgery")
    shot("surgery-suite")
    travel("catcorner")
    shot("cat-studio")
    travel("yardview")
    shot("dog-sensory-yard")
    assert driver.execute_script("return !!document.querySelector('#vpqWingHits .vpqYardButtonQuestion')"), "Yard help marks missing"
    travel("skills")
    shot("clinical-skills")
    for target, screenshot in (
        ("exam", "examination-room"),
        ("pharmacy", "pharmacy-room"),
        ("clinpath", "clinical-pathology-lab"),
        ("isolation", "one-health-isolation"),
        ("mechanism", "mechanism-lab"),
        ("hallway", "clinical-hallway"),
    ):
        travel(target)
        shot(screenshot)
    travel("farm")
    shot("farm-hub")
    # The approved farm PNG and transparent fence are distinct scene layers.
    assert driver.execute_script("return !!document.querySelector('.vpqFarmImageScene image')?.getAttribute('href')?.includes('Pastel Farm Campus Teaching Center.png')"), "Farm background layer missing"
    assert driver.execute_script("return document.querySelectorAll('.vpqFarmImageScene [data-vpq-farmgo]').length >= 9"), "Farm entrance targets missing"
    # Both visual actors must use the same depth model, including uploaded companion art.
    # Read actual computed dimensions/transform, not merely assigned CSS variables.
    front_sizes = driver.execute_script("""
      const a=document.querySelector('#avatarSprite'),p=document.querySelector('#petSprite');
      return {avatar:a.getBoundingClientRect().height,
              petScale:new DOMMatrixReadOnly(getComputedStyle(p).transform).a};
    """)
    # E should not teleport from the foreground; walk deeper to the central barn.
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keydown',{key:'e',bubbles:true}));")
    assert room() == "farm", "Farm interaction entered a building from too far away"
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keydown',{key:'w',bubbles:true}));")
    wait.until(lambda _: driver.execute_script("return Number(document.querySelector('#stage').dataset.farmDepth) >= 44"))
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keyup',{key:'w',bubbles:true}));")
    assert driver.execute_script("return parseFloat(document.querySelector('#avatarSprite').style.getPropertyValue('--vpq-depth-bottom')) >= 50"), "Farm avatar did not move deeper into the scene"
    back_sizes = driver.execute_script("""
      const a=document.querySelector('#avatarSprite'),p=document.querySelector('#petSprite');
      return {avatar:a.getBoundingClientRect().height,
              petScale:new DOMMatrixReadOnly(getComputedStyle(p).transform).a};
    """)
    assert back_sizes["avatar"] < front_sizes["avatar"] * .8, f"Avatar did not shrink enough at rear barns: {front_sizes} -> {back_sizes}"
    assert back_sizes["petScale"] < front_sizes["petScale"] * .8, f"Companion did not shrink as avatar walked backward: {front_sizes} -> {back_sizes}"
    shot("farm-hub-back-barn")
    driver.execute_script("document.dispatchEvent(new KeyboardEvent('keydown',{key:'e',bubbles:true}));")
    wait.until(lambda _: room() == "farm_clinical")
    # Four approved Equine Center scenes must load as navigable in-game views.
    travel("farm")
    driver.execute_script("""
      const door=document.querySelector('#stage [data-vpq-farmgo="farm_equine"]');
      if(!door)throw new Error("Missing Equine Center entrance");
      door.dispatchEvent(new MouseEvent("click",{bubbles:true}));
    """)
    wait.until(lambda _: room() == "farm_equine")
    assert driver.execute_script("return document.querySelector('.vpqEquineScene image')?.getAttribute('href')==='01_main_stable_aisle.png'"), "Equine stable background missing"
    assert driver.execute_script("return document.querySelectorAll('.vpqEquineHotspot').length===3"), "Stable stations missing"
    shot("equine-stable-aisle")
    driver.execute_script('document.querySelector("#stage [data-vpq-equine-go=equine_exam]").dispatchEvent(new MouseEvent("click",{bubbles:true}))')
    wait.until(lambda _: room() == "equine_exam")
    assert driver.execute_script("return document.querySelectorAll('.vpqEquineHotspot').length===5"), "Examination & Diagnostics stations missing"
    shot("equine-exam-diagnostics")
    driver.execute_script('document.querySelector("#stage [data-vpq-equine-station=rads]").dispatchEvent(new MouseEvent("click",{bubbles:true}))')
    wait.until(lambda _: not driver.execute_script("return document.querySelector('#modalWrap').classList.contains('hidden')"))
    assert "Radiograph Viewer" in driver.find_element(By.ID, "modalTitle").text, "Radiograph focus did not open"
    driver.execute_script("document.querySelector('#closeModal').click()")
    driver.execute_script('document.querySelector("#stage [data-vpq-equine-go=equine_rehab]").dispatchEvent(new MouseEvent("click",{bubbles:true}))')
    wait.until(lambda _: room() == "equine_rehab")
    shot("equine-rehab-lameness")
    driver.execute_script('document.querySelector("#stage [data-vpq-equine-go=farm_equine]").dispatchEvent(new MouseEvent("click",{bubbles:true}))')
    driver.execute_script('document.querySelector("#stage [data-vpq-equine-go=equine_farrier]").dispatchEvent(new MouseEvent("click",{bubbles:true}))')
    wait.until(lambda _: room() == "equine_farrier")
    assert driver.execute_script("return !!document.querySelector('#stage [data-vpq-equine-station=hoofboard]')"), "Farrier hoof wall missing"
    shot("equine-farrier-hoof-wall")
    travel("farm")
    driver.execute_script("""
      const door=document.querySelector('#stage [data-vpq-farmgo="farm_poultry"]');
      if(!door)throw new Error('Missing poultry building hotspot');
      door.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    """)
    wait.until(lambda _: room() == "farm_poultry")
    shot("poultry-center")
    # Illustrated poultry/swine rooms intentionally use fixed scenery and suppress the legacy patient overlay.
    assert driver.execute_script("return document.querySelector('#vpqFarmTravel').hidden"), "Legacy travel controls unexpectedly shown in illustrated Poultry Center"
    # Exercise the patient-picker UI through its public launcher without changing the owned collection.
    assert driver.execute_script("return typeof window.VPQ_FARM_OPEN_PATIENT_PICKER === 'function'"), "Missing farm patient picker"
    driver.execute_script("window.VPQ_FARM_OPEN_PATIENT_PICKER('poultry')")
    wait.until(lambda _: "Select Patient" in driver.find_element(By.ID, "modalTitle").text)
    shot("farm-patient-selector")
    driver.execute_script("document.querySelector('#closeModal').click()")
    driver.set_window_size(430, 850)
    travel("study")
    shot("mobile-study-lounge")
    assert driver.execute_script("return ['leftBtn','rightBtn','depthBackBtn','depthFrontBtn','interactBtn','controlHelpBtn'].every(id => {const e=document.getElementById(id);return !!e && e.getBoundingClientRect().width>=35 && getComputedStyle(e).visibility!=='hidden'})"), "Mobile controls missing or too small"
    driver.execute_script("document.querySelector('#controlHelpBtn').click()")
    wait.until(lambda _: not driver.execute_script("return document.querySelector('#modalWrap').classList.contains('hidden')"))
    shot("mobile-control-help")
    driver.execute_script("document.querySelector('#closeModal').click()")
    travel("yardview")
    shot("mobile-dog-yard")
    # A refresh must restore the last room without sending a learner back to Reception.
    driver.refresh()
    wait.until(lambda _: room() == "yardview")
    assert driver.execute_script("return document.querySelector('#stage')?.dataset.room==='yardview'"), "Room reset after reload"
    # Collection opens through the same public launcher as the real in-game button.
    driver.execute_script("window.VPQ_OPEN_MY_COLLECTION()")
    wait.until(lambda _: "My Collection" in driver.find_element(By.ID, "modalTitle").text)
    assert driver.execute_script("return !!document.querySelector('#modalBody [data-vpqv2-room=yardview]')"), "Dog Yard collection tab missing"
    shot("mobile-my-collection")
    driver.execute_script("document.querySelector('#closeModal').click()")
    print("PASS: 16 clinical, learning and animal rooms; CT/MRI split, player activity flow, room reload, inventory, movement reset, mobile controls and patient selector")
finally:
    driver.quit()
