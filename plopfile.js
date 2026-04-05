export default function (plop) {
  plop.setWelcomeMessage('🚀 欢迎使用自动化模板生成工具！');

  // 组件生成器
  plop.setGenerator('component', {
    description: '📦 生成一个 Vue 3 基础组件 (含单元测试)',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: '请输入组件名称 (如 button、user-profile):',
        validate: (value) => {
          if (!value) return '组件名称不能为空';
          return true;
        }
      }
    ],
    actions: [
      {
        type: 'add',
        path: 'src/components/{{properCase name}}/index.vue',
        templateFile: 'plop-templates/component/index.vue.hbs'
      },
      {
        type: 'add',
        path: 'src/components/{{properCase name}}/index.spec.ts',
        templateFile: 'plop-templates/component/component.spec.ts.hbs'
      }
    ]
  });

  // 视图生成器
  plop.setGenerator('view', {
    description: '📄 生成一个 Vue 3 页面 (View)',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: '请输入页面名称 (如 login、user-detail):',
        validate: (value) => {
          if (!value) return '页面名称不能为空';
          return true;
        }
      }
    ],
    actions: [
      {
        type: 'add',
        path: 'src/views/{{properCase name}}/index.vue',
        templateFile: 'plop-templates/view/index.vue.hbs'
      }
    ]
  });

  // Composable 生成器
  plop.setGenerator('composable', {
    description: '🧲 生成一个 Vue 3 Composable (组合式函数)',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: '请输入 Composable 名称 (通常以 use 开头，如 useAuth):',
        validate: (value) => {
          if (!value) return '名称不能为空';
          if (!value.startsWith('use')) return '推荐以 use 开头命名';
          return true;
        }
      }
    ],
    actions: [
      {
        type: 'add',
        path: 'src/composables/{{camelCase name}}.ts',
        templateFile: 'plop-templates/composable/index.ts.hbs'
      },
      {
        type: 'add',
        path: 'src/composables/{{camelCase name}}.spec.ts',
        templateFile: 'plop-templates/composable/composable.spec.ts.hbs'
      }
    ]
  });
}
