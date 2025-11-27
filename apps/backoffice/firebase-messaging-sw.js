// https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API
// https://developer.mozilla.org/en-US/docs/Web/API/WorkerGlobalScope/importScripts
importScripts('https://www.gstatic.com/firebasejs/10.6.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.6.0/firebase-messaging-compat.js');

const config = {
	apiKey: 'AIzaSyCUC9ywUvVESJlSDGfeJHrnJkxc4FwaYu0',
	authDomain: 'jadmin-9d535.firebaseapp.com',
	projectId: 'jadmin-9d535',
	storageBucket: 'jadmin-9d535.appspot.com',
	messagingSenderId: '114158900332',
	appId: '1:114158900332:web:787026352e28eb95177449',
	measurementId: 'G-164QKPJ9M1'
};

const app = self.firebase.initializeApp(config);
const messaging = self.firebase.messaging(app);

// OPTIONAL: Handle background messages if needed
messaging.onBackgroundMessage(payload => {
	self.registration.showNotification(payload.notification.title, {
		body: payload.notification.body,
		data: {
			url: payload.data?.url || '/'
		}
	});
});

self.addEventListener('notificationclick', event => {
	const url = event.notification.data?.url || '/';
	event.notification.close();
	event.waitUntil(
		clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
			for (const client of clientList) {
				if (client.url === url && 'focus' in client) {
					return client.focus();
				}
			}
			if (clients.openWindow) {
				return clients.openWindow(url);
			}
		})
	);
});
