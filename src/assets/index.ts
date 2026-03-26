import ai from './mod-tags/ai.svg'
import campaign from './mod-tags/campaign.svg'
import dataMod from './mod-tags/data-mod.svg'
import graphics from './mod-tags/graphics.svg'
import movie from './mod-tags/movie.svg'
import music from './mod-tags/music.svg'
import randomMaps from './mod-tags/random-maps.svg'
import scenarios from './mod-tags/scenarios.svg'
import sounds from './mod-tags/sounds.svg'
import speech from './mod-tags/speech.svg'
import taunt from './mod-tags/taunt.svg'
import terrain from './mod-tags/terrain.svg'
import menuBg from './mod-tags/menu-bg.svg'
import ui from './mod-tags/ui.svg'
import text from './mod-tags/text.svg'
import other from './mod-tags/other.svg'
import ror from './mod-tags/ror.svg'

import official from './mod-tags/official.svg'
import event from './mod-tags/event.svg'

import subscribersIcon from './subscribers.svg'

export { subscribersIcon }

export const tagIcons: Record<string, string> = {
    'Artificial Intelligence': ai,
    'Campaign': campaign,
    'Data Mod': dataMod,
    'Graphics': graphics,
    'Movie': movie,
    'Music': music,
    'Random Maps': randomMaps,
    'Scenarios': scenarios,
    'Sounds': sounds,
    'Speech': speech,
    'Taunt': taunt,
    'Terrain': terrain,
    'Menu Background': menuBg,
    'User Interface': ui,
    'Text': text,
    'Other': other,
    'Return of Rome': ror,

    // Custom
    'Scenario': scenarios, // TODO clean up mods.json and remove this
    'Official': official,
    'Event': event,
}
