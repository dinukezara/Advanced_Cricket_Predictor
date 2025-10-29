-- ================================================
-- Update Player Photos to Local Images
-- ================================================
-- Run this script after adding your player photos
-- Usage: sqlite3 cricket.db < update-player-photos.sql
-- ================================================

-- India Players
UPDATE players SET photo_url='/images/players/virat-kohli.jpg' WHERE name='Virat Kohli';
UPDATE players SET photo_url='/images/players/rohit-sharma.jpg' WHERE name='Rohit Sharma';
UPDATE players SET photo_url='/images/players/jasprit-bumrah.jpg' WHERE name='Jasprit Bumrah';
UPDATE players SET photo_url='/images/players/ravindra-jadeja.jpg' WHERE name='Ravindra Jadeja';
UPDATE players SET photo_url='/images/players/kl-rahul.jpg' WHERE name='KL Rahul';

-- Australia Players
UPDATE players SET photo_url='/images/players/steve-smith.jpg' WHERE name='Steve Smith';
UPDATE players SET photo_url='/images/players/pat-cummins.jpg' WHERE name='Pat Cummins';
UPDATE players SET photo_url='/images/players/david-warner.jpg' WHERE name='David Warner';
UPDATE players SET photo_url='/images/players/glenn-maxwell.jpg' WHERE name='Glenn Maxwell';
UPDATE players SET photo_url='/images/players/mitchell-starc.jpg' WHERE name='Mitchell Starc';

-- England Players
UPDATE players SET photo_url='/images/players/joe-root.jpg' WHERE name='Joe Root';
UPDATE players SET photo_url='/images/players/ben-stokes.jpg' WHERE name='Ben Stokes';
UPDATE players SET photo_url='/images/players/jos-buttler.jpg' WHERE name='Jos Buttler';
UPDATE players SET photo_url='/images/players/jofra-archer.jpg' WHERE name='Jofra Archer';
UPDATE players SET photo_url='/images/players/jonny-bairstow.jpg' WHERE name='Jonny Bairstow';

-- New Zealand Players
UPDATE players SET photo_url='/images/players/kane-williamson.jpg' WHERE name='Kane Williamson';
UPDATE players SET photo_url='/images/players/trent-boult.jpg' WHERE name='Trent Boult';
UPDATE players SET photo_url='/images/players/ross-taylor.jpg' WHERE name='Ross Taylor';
UPDATE players SET photo_url='/images/players/tim-southee.jpg' WHERE name='Tim Southee';

-- Pakistan Players
UPDATE players SET photo_url='/images/players/babar-azam.jpg' WHERE name='Babar Azam';
UPDATE players SET photo_url='/images/players/shaheen-afridi.jpg' WHERE name='Shaheen Afridi';
UPDATE players SET photo_url='/images/players/mohammad-rizwan.jpg' WHERE name='Mohammad Rizwan';
UPDATE players SET photo_url='/images/players/shadab-khan.jpg' WHERE name='Shadab Khan';

-- South Africa Players
UPDATE players SET photo_url='/images/players/quinton-de-kock.jpg' WHERE name='Quinton de Kock';
UPDATE players SET photo_url='/images/players/kagiso-rabada.jpg' WHERE name='Kagiso Rabada';
UPDATE players SET photo_url='/images/players/temba-bavuma.jpg' WHERE name='Temba Bavuma';

-- West Indies Players
UPDATE players SET photo_url='/images/players/nicholas-pooran.jpg' WHERE name='Nicholas Pooran';
UPDATE players SET photo_url='/images/players/jason-holder.jpg' WHERE name='Jason Holder';
UPDATE players SET photo_url='/images/players/alzarri-joseph.jpg' WHERE name='Alzarri Joseph';

-- Bangladesh Players
UPDATE players SET photo_url='/images/players/shakib-al-hasan.jpg' WHERE name='Shakib Al Hasan';
UPDATE players SET photo_url='/images/players/mushfiqur-rahim.jpg' WHERE name='Mushfiqur Rahim';
UPDATE players SET photo_url='/images/players/mustafizur-rahman.jpg' WHERE name='Mustafizur Rahman';

-- Sri Lanka Players
UPDATE players SET photo_url='/images/players/wanindu-hasaranga.jpg' WHERE name='Wanindu Hasaranga';
UPDATE players SET photo_url='/images/players/kusal-mendis.jpg' WHERE name='Kusal Mendis';
UPDATE players SET photo_url='/images/players/maheesh-theekshana.jpg' WHERE name='Maheesh Theekshana';

-- Afghanistan Players
UPDATE players SET photo_url='/images/players/rashid-khan.jpg' WHERE name='Rashid Khan';
UPDATE players SET photo_url='/images/players/mohammad-nabi.jpg' WHERE name='Mohammad Nabi';
UPDATE players SET photo_url='/images/players/rahmanullah-gurbaz.jpg' WHERE name='Rahmanullah Gurbaz';

-- Verify Updates
SELECT 'Updated ' || COUNT(*) || ' player photos' as Result FROM players WHERE photo_url LIKE '/images/players/%';

