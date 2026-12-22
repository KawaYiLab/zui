<template>
  <div>
    <z-button icon="success">默认按钮</z-button>
    <z-button icon="success" type="primary">主要按钮</z-button>
    <z-button icon="success" type="success">成功按钮</z-button>
    <z-button icon="success" type="info">信息按钮</z-button>
  </div>
  <div>
    <z-button icon="success" type="warning">警告按钮</z-button>
    <z-button icon="success" type="danger">危险按钮</z-button>
    <z-button icon="success" plain>朴素按钮</z-button>
    <z-button icon="success" hollow>镂空按钮</z-button>
  </div>
  <div>
    <z-button icon="success" highlight>醒目按钮</z-button>
    <z-button icon="success" disabled>默认按钮</z-button>
    <z-button icon="success" disabled plain>朴素按钮</z-button>
    <z-button icon="success" disabled hollow>镂空按钮</z-button>
  </div>
  <div>
    <z-button :icon="{ success: '#00cc0d' }">默认按钮</z-button>
    <z-button>
      <i class="z-icon-success"></i>
      <span>默认按钮</span>
    </z-button>
    <z-button>
      <z-icon class="z-icon-success" color="#00cc0d"></z-icon>
      <span>默认按钮</span>
    </z-button>
    <z-button>
      <span>默认按钮</span>
      <i class="z-icon-success"></i>
    </z-button>
  </div>
</template>
