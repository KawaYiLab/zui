<template>
  <div>
    <z-button icon="success">Default</z-button>
    <z-button icon="success" type="primary">Primary</z-button>
    <z-button icon="success" type="success">Success</z-button>
    <z-button icon="success" type="info">Info</z-button>
  </div>
  <div>
    <z-button icon="success" type="warning">Warning</z-button>
    <z-button icon="success" type="danger">Danger</z-button>
    <z-button icon="success" plain>Plain</z-button>
    <z-button icon="success" hollow>Hollow</z-button>
  </div>
  <div>
    <z-button icon="success" highlight>Highlight</z-button>
    <z-button icon="success" disabled>Default</z-button>
    <z-button icon="success" disabled plain>Plain</z-button>
    <z-button icon="success" disabled hollow>Hollow</z-button>
  </div>
  <div>
    <z-button :icon="{ success: '#00cc0d' }">Default</z-button>
    <z-button>
      <i class="z-icon-success"></i>
      <span>Default</span>
    </z-button>
    <z-button>
      <z-icon class="z-icon-success" color="#00cc0d"></z-icon>
      <span>Default</span>
    </z-button>
    <z-button>
      <span>Default</span>
      <i class="z-icon-success"></i>
    </z-button>
  </div>
</template>
