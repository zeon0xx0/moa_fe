import { create } from 'zustand';

export const useChatStore = create(set => ({
  messages: [
    {
      role: 'assistant',
      content:
        '안녕하세요, 저는 모봇이에요🤖\n오늘은 어떤 복지를 찾고 싶으세요?\n궁금하신 게 있다면 말씀해 주세요, 바로 찾아드릴게요 🚀',
    },
  ],

  addMessage: msg =>
    set(state => ({
      messages: [...state.messages, msg],
    })),

  resetMessages: () =>
    set({
      messages: [
        {
          role: 'assistant',
          content:
            '안녕하세요, 저는 모봇이에요🤖\n오늘은 어떤 복지를 찾고 싶으세요?\n궁금하신 게 있다면 말씀해 주세요, 바로 찾아드릴게요 🚀',
        },
      ],
    }),
  isInternalNavigation: false,
  setInternalNavigation: value => set({ isInternalNavigation: value }),
}));
