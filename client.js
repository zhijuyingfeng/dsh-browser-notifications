/**
 * Browser half of the DSH browser-notification bundle.
 *
 * The Session status service already computes running state and the effective
 * pending interaction for every Session. This module only turns the changes in
 * that table into browser notifications and owns the permission preference UI.
 */
window.__ModuleLoader__.load({
  id: "@local/dsh-browser-notifications",
  factory(require) {
    const React = require("react")
    const h = React.createElement
    const NS = "browserNotifications"
    const STORAGE_KEY = "dsh.browser-notifications.enabled.v1"

    const zh = {
      "settings.title": "浏览器通知",
      "settings.description": "当此 DSH 标签页不在前台时，任务结束或需要你回答、授权会发送通知。点击通知可返回 DSH。",
      "settings.descriptionBlocked": "浏览器已阻止通知。请在站点设置中允许 DSH 发送通知，然后重新开启。",
      "settings.descriptionUnsupported": "此浏览器不支持系统通知。",
      "settings.errorBlocked": "此浏览器已阻止 DSH 发送通知。请在站点设置中允许通知，然后重试。",
      "settings.errorNotGranted": "未获得通知权限，请重试。",
      "settings.errorUnsupported": "此浏览器不支持通知。",
      "settings.errorRequest": "无法申请通知权限，请重试。",
      "settings.test": "发送测试通知",
      "notify.test.title": "测试通知",
      "notify.test.body": "浏览器通知已生效。",
      "notify.finished.title": "任务已结束",
      "notify.finished.body": "“{title}”已结束。点击返回 DSH。",
      "notify.failed.title": "任务失败",
      "notify.failed.body": "“{title}”未成功完成。点击返回 DSH。",
      "notify.approval.title": "需要你的授权",
      "notify.approval.body": "“{title}”正在等待你授权。点击返回 DSH。",
      "notify.question.title": "需要你的回答",
      "notify.question.body": "“{title}”正在等待你的回答。点击返回 DSH。",
      "notify.generic.title": "需要你的操作",
      "notify.generic.body": "“{title}”正在等待你处理。点击返回 DSH。"
    }

    const en = {
      "settings.title": "Browser notifications",
      "settings.description": "Notify me when a task finishes or needs my answer or approval while this DSH tab is in the background. Click a notification to return to DSH.",
      "settings.descriptionBlocked": "Notifications are blocked by this browser. Allow them for DSH in the site settings, then turn this on again.",
      "settings.descriptionUnsupported": "This browser does not support system notifications.",
      "settings.errorBlocked": "This browser is blocking notifications for DSH. Allow them in the site settings, then try again.",
      "settings.errorNotGranted": "Notification permission was not granted. Try again.",
      "settings.errorUnsupported": "This browser does not support notifications.",
      "settings.errorRequest": "Notification permission could not be requested. Try again.",
      "settings.test": "Send test notification",
      "notify.test.title": "Test notification",
      "notify.test.body": "Browser notifications are working.",
      "notify.finished.title": "Task finished",
      "notify.finished.body": "“{title}” finished. Click to return to DSH.",
      "notify.failed.title": "Task failed",
      "notify.failed.body": "“{title}” did not finish successfully. Click to return to DSH.",
      "notify.approval.title": "Approval needed",
      "notify.approval.body": "“{title}” is waiting for your approval. Click to return to DSH.",
      "notify.question.title": "Your answer is needed",
      "notify.question.body": "“{title}” is waiting for your answer. Click to return to DSH.",
      "notify.generic.title": "Your input is needed",
      "notify.generic.body": "“{title}” is waiting for you. Click to return to DSH."
    }

    const ja = {
      "settings.title": "ブラウザ通知",
      "settings.description": "この DSH タブがバックグラウンドにある間に、タスクの終了や回答・承認が必要になったときに通知します。通知をクリックすると DSH に戻ります。",
      "settings.descriptionBlocked": "ブラウザが通知をブロックしています。サイト設定で DSH の通知を許可してから、もう一度オンにしてください。",
      "settings.descriptionUnsupported": "このブラウザはシステム通知に対応していません。",
      "settings.errorBlocked": "このブラウザは DSH の通知をブロックしています。サイト設定で通知を許可してから、もう一度お試しください。",
      "settings.errorNotGranted": "通知の許可が得られませんでした。もう一度お試しください。",
      "settings.errorUnsupported": "このブラウザは通知に対応していません。",
      "settings.errorRequest": "通知の許可をリクエストできませんでした。もう一度お試しください。",
      "settings.test": "テスト通知を送信",
      "notify.test.title": "テスト通知",
      "notify.test.body": "ブラウザ通知が有効になりました。",
      "notify.finished.title": "タスク終了",
      "notify.finished.body": "「{title}」が終了しました。クリックして DSH に戻ります。",
      "notify.failed.title": "タスク失敗",
      "notify.failed.body": "「{title}」は正常に完了しませんでした。クリックして DSH に戻ります。",
      "notify.approval.title": "承認が必要です",
      "notify.approval.body": "「{title}」が承認を待っています。クリックして DSH に戻ります。",
      "notify.question.title": "回答が必要です",
      "notify.question.body": "「{title}」が回答を待っています。クリックして DSH に戻ります。",
      "notify.generic.title": "入力が必要です",
      "notify.generic.body": "「{title}」が対応を待っています。クリックして DSH に戻ります。"
    }

    const es = {
      "settings.title": "Notificaciones del navegador",
      "settings.description": "Avísame cuando una tarea termine o necesite mi respuesta o aprobación mientras esta pestaña de DSH esté en segundo plano. Haz clic en una notificación para volver a DSH.",
      "settings.descriptionBlocked": "El navegador bloquea las notificaciones. Permite las notificaciones de DSH en los ajustes del sitio y vuelve a activarlas.",
      "settings.descriptionUnsupported": "Este navegador no admite notificaciones del sistema.",
      "settings.errorBlocked": "El navegador está bloqueando las notificaciones de DSH. Permite las notificaciones en los ajustes del sitio e inténtalo de nuevo.",
      "settings.errorNotGranted": "No se concedió permiso para las notificaciones. Inténtalo de nuevo.",
      "settings.errorUnsupported": "Este navegador no admite notificaciones.",
      "settings.errorRequest": "No se pudo solicitar permiso para las notificaciones. Inténtalo de nuevo.",
      "settings.test": "Enviar notificación de prueba",
      "notify.test.title": "Notificación de prueba",
      "notify.test.body": "Las notificaciones del navegador funcionan.",
      "notify.finished.title": "Tarea finalizada",
      "notify.finished.body": "«{title}» ha finalizado. Haz clic para volver a DSH.",
      "notify.failed.title": "Tarea fallida",
      "notify.failed.body": "«{title}» no ha terminado correctamente. Haz clic para volver a DSH.",
      "notify.approval.title": "Se necesita aprobación",
      "notify.approval.body": "«{title}» está esperando tu aprobación. Haz clic para volver a DSH.",
      "notify.question.title": "Se necesita tu respuesta",
      "notify.question.body": "«{title}» está esperando tu respuesta. Haz clic para volver a DSH.",
      "notify.generic.title": "Se necesita tu intervención",
      "notify.generic.body": "«{title}» está esperando tu respuesta o acción. Haz clic para volver a DSH."
    }

    const fr = {
      "settings.title": "Notifications du navigateur",
      "settings.description": "M’avertir lorsqu’une tâche se termine ou attend ma réponse ou mon autorisation pendant que cet onglet DSH est en arrière-plan. Cliquez sur une notification pour revenir à DSH.",
      "settings.descriptionBlocked": "Le navigateur bloque les notifications. Autorisez les notifications pour DSH dans les paramètres du site, puis réactivez cette option.",
      "settings.descriptionUnsupported": "Ce navigateur ne prend pas en charge les notifications système.",
      "settings.errorBlocked": "Le navigateur bloque les notifications pour DSH. Autorisez-les dans les paramètres du site, puis réessayez.",
      "settings.errorNotGranted": "L’autorisation de notification n’a pas été accordée. Réessayez.",
      "settings.errorUnsupported": "Ce navigateur ne prend pas en charge les notifications.",
      "settings.errorRequest": "Impossible de demander l’autorisation de notification. Réessayez.",
      "settings.test": "Envoyer une notification de test",
      "notify.test.title": "Notification de test",
      "notify.test.body": "Les notifications du navigateur fonctionnent.",
      "notify.finished.title": "Tâche terminée",
      "notify.finished.body": "« {title} » est terminée. Cliquez pour revenir à DSH.",
      "notify.failed.title": "Échec de la tâche",
      "notify.failed.body": "« {title} » ne s’est pas terminée correctement. Cliquez pour revenir à DSH.",
      "notify.approval.title": "Autorisation requise",
      "notify.approval.body": "« {title} » attend votre autorisation. Cliquez pour revenir à DSH.",
      "notify.question.title": "Votre réponse est requise",
      "notify.question.body": "« {title} » attend votre réponse. Cliquez pour revenir à DSH.",
      "notify.generic.title": "Votre intervention est requise",
      "notify.generic.body": "« {title} » attend votre réponse ou votre action. Cliquez pour revenir à DSH."
    }

    const de = {
      "settings.title": "Browserbenachrichtigungen",
      "settings.description": "Benachrichtigt mich, wenn eine Aufgabe beendet ist oder meine Antwort oder Zustimmung benötigt wird, während dieser DSH-Tab im Hintergrund ist. Klicken Sie auf eine Benachrichtigung, um zu DSH zurückzukehren.",
      "settings.descriptionBlocked": "Der Browser blockiert Benachrichtigungen. Erlauben Sie Benachrichtigungen für DSH in den Website-Einstellungen und aktivieren Sie diese Option erneut.",
      "settings.descriptionUnsupported": "Dieser Browser unterstützt keine Systembenachrichtigungen.",
      "settings.errorBlocked": "Der Browser blockiert Benachrichtigungen für DSH. Erlauben Sie sie in den Website-Einstellungen und versuchen Sie es erneut.",
      "settings.errorNotGranted": "Die Benachrichtigungsberechtigung wurde nicht erteilt. Versuchen Sie es erneut.",
      "settings.errorUnsupported": "Dieser Browser unterstützt keine Benachrichtigungen.",
      "settings.errorRequest": "Die Benachrichtigungsberechtigung konnte nicht angefordert werden. Versuchen Sie es erneut.",
      "settings.test": "Testbenachrichtigung senden",
      "notify.test.title": "Testbenachrichtigung",
      "notify.test.body": "Browserbenachrichtigungen funktionieren.",
      "notify.finished.title": "Aufgabe beendet",
      "notify.finished.body": "„{title}“ ist beendet. Klicken Sie, um zu DSH zurückzukehren.",
      "notify.failed.title": "Aufgabe fehlgeschlagen",
      "notify.failed.body": "„{title}“ wurde nicht erfolgreich abgeschlossen. Klicken Sie, um zu DSH zurückzukehren.",
      "notify.approval.title": "Zustimmung erforderlich",
      "notify.approval.body": "„{title}“ wartet auf Ihre Zustimmung. Klicken Sie, um zu DSH zurückzukehren.",
      "notify.question.title": "Ihre Antwort wird benötigt",
      "notify.question.body": "„{title}“ wartet auf Ihre Antwort. Klicken Sie, um zu DSH zurückzukehren.",
      "notify.generic.title": "Ihre Eingabe wird benötigt",
      "notify.generic.body": "„{title}“ wartet auf Sie. Klicken Sie, um zu DSH zurückzukehren."
    }

    const ru = {
      "settings.title": "Уведомления браузера",
      "settings.description": "Сообщать, когда задача завершена или требуется мой ответ либо разрешение, пока эта вкладка DSH находится в фоне. Нажмите на уведомление, чтобы вернуться в DSH.",
      "settings.descriptionBlocked": "Браузер блокирует уведомления. Разрешите уведомления для DSH в настройках сайта и включите эту опцию снова.",
      "settings.descriptionUnsupported": "Этот браузер не поддерживает системные уведомления.",
      "settings.errorBlocked": "Браузер блокирует уведомления для DSH. Разрешите их в настройках сайта и повторите попытку.",
      "settings.errorNotGranted": "Разрешение на уведомления не получено. Повторите попытку.",
      "settings.errorUnsupported": "Этот браузер не поддерживает уведомления.",
      "settings.errorRequest": "Не удалось запросить разрешение на уведомления. Повторите попытку.",
      "settings.test": "Отправить тестовое уведомление",
      "notify.test.title": "Тестовое уведомление",
      "notify.test.body": "Уведомления браузера работают.",
      "notify.finished.title": "Задача завершена",
      "notify.finished.body": "«{title}» завершена. Нажмите, чтобы вернуться в DSH.",
      "notify.failed.title": "Задача не выполнена",
      "notify.failed.body": "«{title}» завершилась с ошибкой. Нажмите, чтобы вернуться в DSH.",
      "notify.approval.title": "Требуется разрешение",
      "notify.approval.body": "«{title}» ожидает вашего разрешения. Нажмите, чтобы вернуться в DSH.",
      "notify.question.title": "Требуется ваш ответ",
      "notify.question.body": "«{title}» ожидает вашего ответа. Нажмите, чтобы вернуться в DSH.",
      "notify.generic.title": "Требуется ваше действие",
      "notify.generic.body": "«{title}» ожидает вашего ответа или действия. Нажмите, чтобы вернуться в DSH."
    }

    const pt = {
      "settings.title": "Notificações do navegador",
      "settings.description": "Avise quando uma tarefa terminar ou precisar da minha resposta ou aprovação enquanto esta aba do DSH estiver em segundo plano. Clique na notificação para voltar ao DSH.",
      "settings.descriptionBlocked": "O navegador está bloqueando as notificações. Permita notificações para o DSH nas configurações do site e ative esta opção novamente.",
      "settings.descriptionUnsupported": "Este navegador não oferece suporte a notificações do sistema.",
      "settings.errorBlocked": "O navegador está bloqueando notificações para o DSH. Permita-as nas configurações do site e tente novamente.",
      "settings.errorNotGranted": "A permissão para notificações não foi concedida. Tente novamente.",
      "settings.errorUnsupported": "Este navegador não oferece suporte a notificações.",
      "settings.errorRequest": "Não foi possível solicitar permissão para notificações. Tente novamente.",
      "settings.test": "Enviar notificação de teste",
      "notify.test.title": "Notificação de teste",
      "notify.test.body": "As notificações do navegador estão funcionando.",
      "notify.finished.title": "Tarefa finalizada",
      "notify.finished.body": "“{title}” foi finalizada. Clique para voltar ao DSH.",
      "notify.failed.title": "Tarefa falhou",
      "notify.failed.body": "“{title}” não terminou com sucesso. Clique para voltar ao DSH.",
      "notify.approval.title": "Aprovação necessária",
      "notify.approval.body": "“{title}” está aguardando sua aprovação. Clique para voltar ao DSH.",
      "notify.question.title": "Sua resposta é necessária",
      "notify.question.body": "“{title}” está aguardando sua resposta. Clique para voltar ao DSH.",
      "notify.generic.title": "Sua ação é necessária",
      "notify.generic.body": "“{title}” está aguardando você. Clique para voltar ao DSH."
    }

    const dictionaries = { zh, en, ja, es, fr, de, ru, pt }
    const pendingNotifications = new Map()

    /* ------------------------------------------------------------------ */
    /* Local preference (the browser owns the permission itself)          */
    /* ------------------------------------------------------------------ */

    const enabledListeners = new Set()

    function readEnabled() {
      try {
        return window.localStorage.getItem(STORAGE_KEY) === "1"
      } catch {
        return false
      }
    }

    function emitEnabledChange() {
      for (const listener of [...enabledListeners]) {
        try {
          listener()
        } catch {
          // A listener must not prevent other listeners from observing the change.
        }
      }
    }

    function writeEnabled(enabled) {
      try {
        window.localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0")
      } catch {
        // Private browsing or a storage policy may make the preference unavailable.
      }
      emitEnabledChange()
    }

    function subscribeEnabled(listener) {
      enabledListeners.add(listener)
      const onStorage = (event) => {
        if (event.key === STORAGE_KEY || event.key === null) listener()
      }
      window.addEventListener("storage", onStorage)
      return () => {
        enabledListeners.delete(listener)
        window.removeEventListener("storage", onStorage)
      }
    }

    /* ------------------------------------------------------------------ */
    /* Browser notification primitives                                    */
    /* ------------------------------------------------------------------ */

    function notificationsSupported() {
      return typeof window !== "undefined" && typeof window.Notification === "function"
    }

    function notificationPermission() {
      return notificationsSupported() ? window.Notification.permission : "unsupported"
    }

    function canNotify() {
      return notificationsSupported() && window.Notification.permission === "granted" && readEnabled()
    }

    function pageIsFocused() {
      return typeof document !== "undefined"
        && document.visibilityState === "visible"
        && typeof document.hasFocus === "function"
        && document.hasFocus()
    }

    function requestNotificationPermission() {
      return new Promise((resolve) => {
        if (!notificationsSupported()) {
          resolve("unsupported")
          return
        }
        let settled = false
        const settle = (result) => {
          if (settled) return
          settled = true
          resolve(result)
        }
        try {
          const result = window.Notification.requestPermission(settle)
          if (result && typeof result.then === "function") {
            result.then(settle, () => { settle(notificationPermission()) })
          }
        } catch {
          settle(notificationPermission())
        }
      })
    }

    function showNotification({ title, body }) {
      if (!canNotify()) return undefined
      try {
        // Do not reuse a notification tag. Browsers treat a same-tag notification
        // as an update to the existing one, and some (including Firefox on macOS)
        // can play the alert sound without presenting a fresh banner.
        const notification = new window.Notification(title, { body })
        notification.onclick = () => {
          notification.close()
          try {
            window.focus()
          } catch {
            // Some embedded webviews reject programmatic focus; the browser
            // still activates this tab for a notification click.
          }
        }
        return notification
      } catch (error) {
        console.warn("[browser-notifications] Could not show a notification:", error)
        return undefined
      }
    }

    function closePendingNotification(sessionId) {
      const notification = pendingNotifications.get(sessionId)
      if (notification === undefined) return
      pendingNotifications.delete(sessionId)
      try {
        notification.close()
      } catch {
        // The browser already dismissed or revoked this notification.
      }
    }

    function closeAllPendingNotifications() {
      for (const sessionId of [...pendingNotifications.keys()]) {
        closePendingNotification(sessionId)
      }
    }

    /* ------------------------------------------------------------------ */
    /* Session status observation                                         */
    /* ------------------------------------------------------------------ */

    function sessionSummary(ctx, sessionId) {
      try {
        const list = ctx.sessions.list.getSnapshot()
        return list && list.byId ? list.byId[sessionId] : undefined
      } catch {
        return undefined
      }
    }

    function sessionTitle(ctx, sessionId) {
      const summary = sessionSummary(ctx, sessionId)
      return summary?.displayTitle || summary?.title || String(sessionId)
    }

    function statusSnapshot(source) {
      const snapshot = new Map()
      for (const [sessionId, status] of source) {
        snapshot.set(sessionId, {
          running: status.running,
          pendingKey: status.pendingInteraction?.key,
          pendingKind: status.pendingInteraction?.kind,
          completionFailed: status.completionFailed === true,
        })
      }
      return snapshot
    }

    function showPendingNotification(ctx, t, sessionId, kind) {
      closePendingNotification(sessionId)
      if (pageIsFocused()) return
      const category = kind === "approval" ? "approval" : kind === "question" ? "question" : "generic"
      const notification = showNotification({
        title: t(`notify.${category}.title`),
        body: t(`notify.${category}.body`, { title: sessionTitle(ctx, sessionId) }),
      })
      if (notification === undefined) return
      pendingNotifications.set(sessionId, notification)
      notification.onclose = () => {
        if (pendingNotifications.get(sessionId) === notification) {
          pendingNotifications.delete(sessionId)
        }
      }
    }

    function showCompletionNotification(ctx, t, sessionId, failed) {
      closePendingNotification(sessionId)
      if (pageIsFocused()) return
      const summary = sessionSummary(ctx, sessionId)
      if (summary?.origin === "subagent") return
      const category = failed ? "failed" : "finished"
      showNotification({
        title: t(`notify.${category}.title`),
        body: t(`notify.${category}.body`, { title: sessionTitle(ctx, sessionId) }),
      })
    }

    function trackSessionStatus(ctx) {
      const status = ctx.uiSession.sessionStatus
      const t = ctx.locale.bind(NS)
      let previous = statusSnapshot(status.getSnapshot())
      const unsubscribe = status.subscribe(() => {
        const next = statusSnapshot(status.getSnapshot())
        try {
          for (const sessionId of previous.keys()) {
            if (!next.has(sessionId)) closePendingNotification(sessionId)
          }
          for (const [sessionId, current] of next) {
            const prior = previous.get(sessionId)
            if (prior === undefined) continue
            if (
              current.pendingKey !== undefined
              && current.pendingKey !== prior.pendingKey
            ) {
              showPendingNotification(ctx, t, sessionId, current.pendingKind)
            } else if (prior.pendingKey !== undefined && current.pendingKey === undefined) {
              closePendingNotification(sessionId)
            }
            if (prior.running === true && current.running === false) {
              showCompletionNotification(ctx, t, sessionId, current.completionFailed)
            }
          }
        } finally {
          previous = next
        }
      })
      return () => {
        unsubscribe()
        closeAllPendingNotifications()
      }
    }

    /* ------------------------------------------------------------------ */
    /* General Settings row                                               */
    /* ------------------------------------------------------------------ */

    const ROW_CSS = `
      .dsh-browser-notifications-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding: 16px 0;
        border-bottom: 0.5px solid var(--dsw-alias-border-l2);
      }
      .dsh-browser-notifications-text {
        flex: 1;
        min-width: 0;
      }
      .dsh-browser-notifications-title {
        color: var(--dsw-alias-label-primary);
        font-size: 14px;
        line-height: 20px;
      }
      .dsh-browser-notifications-description {
        margin-top: 4px;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .dsh-browser-notifications-error {
        margin-top: 4px;
        color: var(--dsw-alias-state-error-primary);
        font-size: 12px;
        line-height: 18px;
      }
      .dsh-browser-notifications-test {
        display: inline-block;
        margin-top: 6px;
        padding: 0;
        border: 0;
        border-radius: 2px;
        background: transparent;
        color: var(--dsw-alias-brand-primary);
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        text-align: left;
        cursor: pointer;
      }
      @media (hover: hover) {
        .dsh-browser-notifications-test:hover {
          text-decoration: underline;
        }
      }
      .dsh-browser-notifications-test:focus-visible {
        outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dsh-browser-notifications-switch {
        box-sizing: border-box;
        position: relative;
        flex: 0 0 auto;
        width: 36px;
        height: 20px;
        padding: 2px;
        border: 0;
        border-radius: 999px;
        corner-shape: round;
        background: var(--dsw-alias-border-l3);
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
      }
      .dsh-browser-notifications-switch[aria-checked="true"] {
        background: var(--dsw-alias-brand-primary);
      }
      .dsh-browser-notifications-switch:disabled {
        cursor: default;
        opacity: 0.5;
      }
      .dsh-browser-notifications-switch:focus-visible {
        outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 2px;
      }
      .dsh-browser-notifications-thumb {
        display: block;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        corner-shape: round;
        background: var(--dsw-alias-label-primary-foreground);
        transition: transform 120ms ease;
      }
      .dsh-browser-notifications-switch[aria-checked="false"] .dsh-browser-notifications-thumb {
        background: var(--dsw-alias-switch-thumb);
      }
      .dsh-browser-notifications-switch[aria-checked="true"] .dsh-browser-notifications-thumb {
        transform: translateX(16px);
      }
      @media (prefers-reduced-motion: reduce) {
        .dsh-browser-notifications-thumb {
          transition: none;
        }
      }
    `

    function SettingsRow({ t }) {
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState("")
      const [, bump] = React.useState(0)
      const descriptionId = React.useId()
      const permissionRef = React.useRef(notificationPermission())

      const refresh = React.useCallback(() => {
        const nextPermission = notificationPermission()
        if (nextPermission !== permissionRef.current) {
          permissionRef.current = nextPermission
          setError("")
        }
        bump(value => value + 1)
      }, [])

      React.useEffect(() => {
        const unsubscribe = subscribeEnabled(refresh)
        const onFocus = () => { refresh() }
        const onVisibility = () => { refresh() }
        window.addEventListener("focus", onFocus)
        document.addEventListener("visibilitychange", onVisibility)
        return () => {
          unsubscribe()
          window.removeEventListener("focus", onFocus)
          document.removeEventListener("visibilitychange", onVisibility)
        }
      }, [refresh])

      const supported = notificationsSupported()
      const permission = notificationPermission()
      const enabled = supported && permission === "granted" && readEnabled()
      const blocked = supported && permission === "denied"
      const description = !supported
        ? t("settings.descriptionUnsupported")
        : blocked
          ? t("settings.descriptionBlocked")
          : t("settings.description")

      const sendTestNotification = React.useCallback(() => {
        if (!enabled) return
        showNotification({
          title: t("notify.test.title"),
          body: t("notify.test.body"),
        })
      }, [enabled, t])

      const change = React.useCallback(async (next) => {
        setError("")
        if (!next) {
          writeEnabled(false)
          return
        }
        if (!notificationsSupported()) {
          setError(t("settings.errorUnsupported"))
          return
        }
        if (notificationPermission() === "denied") {
          permissionRef.current = "denied"
          writeEnabled(false)
          setError(t("settings.errorBlocked"))
          return
        }
        setBusy(true)
        try {
          const result = notificationPermission() === "granted"
            ? "granted"
            : await requestNotificationPermission()
          if (result === "granted") {
            writeEnabled(true)
          } else {
            writeEnabled(false)
            setError(
              result === "denied"
                ? t("settings.errorBlocked")
                : result === "unsupported"
                  ? t("settings.errorUnsupported")
                  : t("settings.errorNotGranted"),
            )
          }
        } catch {
          writeEnabled(false)
          setError(t("settings.errorRequest"))
        } finally {
          permissionRef.current = notificationPermission()
          setBusy(false)
        }
      }, [t])

      return h("div", { className: "dsh-browser-notifications-row" },
        h("style", null, ROW_CSS),
        h("div", { className: "dsh-browser-notifications-text" },
          h("div", { className: "dsh-browser-notifications-title" }, t("settings.title")),
          h("div", { className: "dsh-browser-notifications-description", id: descriptionId }, description),
          error !== "" && h("div", {
            className: "dsh-browser-notifications-error",
            role: "alert",
          }, error),
          enabled && h("button", {
            type: "button",
            className: "dsh-browser-notifications-test",
            onClick: sendTestNotification,
          }, t("settings.test")),
        ),
        h("button", {
          type: "button",
          role: "switch",
          "aria-checked": enabled,
          "aria-label": t("settings.title"),
          "aria-describedby": descriptionId,
          disabled: busy || !supported,
          className: "dsh-browser-notifications-switch",
          onClick: () => { void change(!enabled) },
        }, h("span", { className: "dsh-browser-notifications-thumb" })),
      )
    }

    return {
      inject: ["uiSession", "uiSession.sessionStatus", "sessions", "locale", "slots"],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, dictionaries),
          "browser-notifications: dictionaries",
        )
        ctx.effect(
          () => trackSessionStatus(ctx),
          "browser-notifications: session status",
        )
        ctx.slots.inject("settings.general.group.notifications.item", () => ctx.slots.register({
          name: "settings.general.group.notifications.item",
          id: "browser-notifications",
          order: 10,
          locale: NS,
        }, SettingsRow))
      },
    }
  },
})
