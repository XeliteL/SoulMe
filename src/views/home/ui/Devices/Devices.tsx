import Grid from "@/shared/ui/Grid"
import Section from "@/shared/ui/Section"

import DeviceCard from "./components/DeviceCard"
import { deviceItems } from "./config/deviceItems"

const Devices = () => {
  return (
    <Section
      title="Смотри аниме на любом устройстве"
      id="devices"
      description="SoulMe работает на любом устройстве - от смартфона до телевизора. Смотрите любимые фильмы и сериалы дома или в дороге, не привязываясь к одному экрану."
    >
      <Grid columns={4}>
        {deviceItems.map(({ id, ...deviceItem }) => (
          <DeviceCard {...deviceItem} key={id} />
        ))}
      </Grid>
    </Section>
  )
}

export default Devices
