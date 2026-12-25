---
type: event
interface: DSldWorksEvents_ActiveModelDocChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# DSldWorksEvents_ActiveModelDocChangeNotifyEventHandler

Post-notifies the user program when the active IModelDoc2 object has changed.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_ActiveModelDocChangeNotifyEventHandler()
```

## Remarks

The active IModelDoc2 object represents the document that is currently being edited by the end-user. This notification is not sent when a part or subassembly is being edited in the context of an assembly. On receiving this event, you can call ISldWorks::ActiveDoc or ISldWorks:IActiveDoc2 to get the actual IModelDoc2 pointer.

This event is only sent when the active window in the SOLIDWORKS session actually changes to a new active model document. Window changes are not guaranteed during, for example, the shutdown of the SOLIDWORKS application. For example, if the SOLIDWORKS application closes a non-active document, there is no need to activate a new document window.

If developing a C++ application, use swAppModelDocChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
