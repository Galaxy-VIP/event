//event level
client.on('messageCreate', async message => {
    if (message.author.bot) return;
    if(message.channel.id === "887674414597013514") {
    const levelEvent = require('./models/eventlevel')
    let levelData = await eventSchema.findOne({ id: message.author.id });
    const prem = message.guild.members.cache.get(message.member.id)

    if (!levelData) {
        levelData = await eventSchema.create({ guild: message.guild.id, id: message.author.id, eventxp: 0, eventlevel: 0, buff: 1.2});
        if(prem.premiumSince) {
            levelData.vipBuff = true
            await levelData.save()
        } else {
            levelData.vipBuff = false
            await levelData.save()
        }
    }

    //const xpGiveRandom = Math.floor(Math.random() * 6) + 1
    const premXp = Math.floor(Math.random() * 100) * 2
    const xpGive = Math.floor(Math.random() * 40) * 2;
    const coinsGive = Math.floor(Math.random() * 90) * 2;
    const xpRequire = levelData.eventlevel * levelData.eventlevel * 100 + 250;

    if (levelData.eventxp + xpGive >= xpRequire) {
        //levelData.xp -= xpRequire;
        levelData.eventxp = 0
        levelData.eventlevel += 1;
        await levelData.save();
        
        
    } else {
        levelData.eventxp += 0
        if(levelData.vipBuff == true) {
levelData.eventExp += 0
}
        await levelData.save()
    }
    }
})
//event level
