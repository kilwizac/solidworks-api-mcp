---
type: event
interface: DSldWorksEvents_ActiveDocChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# DSldWorksEvents_ActiveDocChangeNotifyEventHandler

Post-notifies the user program when the active window has changed. This change can be between windows of the same document or between windows of different documents.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_ActiveDocChangeNotifyEventHandler()
```

## Remarks

For example, if you open two documents and then select Window, New Window for one of the documents, you will have three windows visible in your SOLIDWORKS session. This event is sent when you switch between any combination of those windows.

This event is only sent when the active window in the SOLIDWORKS session actually changes to a new active window. Window activations are not guaranteed during, for example, the shutdown of the SOLIDWORKS application. For example, if the SOLIDWORKS application closes a non-active document, then there re is no need to activate a new window.

If developing a C++ application, use swAppDocChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
