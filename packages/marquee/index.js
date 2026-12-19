import ZMarquee from './marquee.vue'

ZMarquee.install = function(app) {
  app.component(ZMarquee.name, ZMarquee)
}

export default ZMarquee
