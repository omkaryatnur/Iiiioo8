const mineflayer = require('mineflayer')
const { pathfinder, goals } = require('mineflayer-pathfinder')
const collectBlock = require('mineflayer-collectblock').plugin
const pvp = require('mineflayer-pvp').plugin
const autoeat = require('mineflayer-auto-eat').plugin

function createBot() {

const bot = mineflayer.createBot({
  host: "
memess.falix.app",
  port: 25565,
  username: "WorkerBot"
})

bot.loadPlugin(pathfinder)
bot.loadPlugin(collectBlock)
bot.loadPlugin(pvp)
bot.loadPlugin(autoeat)

bot.once('spawn', () => {

console.log("Bot joined server")

// Auto eat
bot.autoEat.options = {
priority: "foodPoints",
startAt: 14
}

// Random movement
setInterval(() => {

const actions = ['forward','back','left','right','jump']
const action = actions[Math.floor(Math.random()*actions.length)]

bot.setControlState(action, true)

setTimeout(() => {
bot.setControlState(action, false)
}, 1000)

}, 5000)

})

// Mining
setInterval(async () => {

const block = bot.findBlock({
matching: block => bot.canDigBlock(block),
maxDistance: 16
})

if(block){
try{
await bot.collectBlock.collect(block)
}catch(err){}
}

},20000)

// Farming
setInterval(() => {

const crop = bot.findBlock({
matching: block => block.name.includes("wheat"),
maxDistance: 16
})

if(crop){
bot.collectBlock.collect(crop)
}

},30000)

// Guard / PvP
bot.on('entityHurt', (entity) => {

if(entity === bot.entity){

const enemy = bot.nearestEntity(e => e.type === "player")

if(enemy){
bot.pvp.attack(enemy)
}

}

})

// Respawn
bot.on('death', () => {
setTimeout(()=>bot.respawn(),2000)
})

// Reconnect
bot.on('end', () => {
console.log("Bot reconnecting...")
setTimeout(createBot,10000)
})

}

createBot()
