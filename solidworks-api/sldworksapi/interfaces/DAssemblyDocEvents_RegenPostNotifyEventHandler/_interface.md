---
type: event
interface: DAssemblyDocEvents_RegenPostNotifyEventHandler
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_RegenPostNotifyEventHandler

Obsolete. Superseded by DAssemblyDocEvents RegenPostNotify2EventHandler.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_RegenPostNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyRegenPostNotify to register for this notification.

You can also use IModelDoc2::GetUpdateStamp to determine when changes take place in this document.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
