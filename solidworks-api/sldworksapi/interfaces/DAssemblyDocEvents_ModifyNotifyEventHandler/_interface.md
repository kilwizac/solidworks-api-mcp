---
type: event
interface: DAssemblyDocEvents_ModifyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_ModifyNotifyEventHandler

Fired when a document is marked dirty for the first time.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ModifyNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyModifyNotify to register for this notification.

If the user saves the document in the current SOLIDWORKS Design session, then the event is fired when the document is marked dirty again.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
