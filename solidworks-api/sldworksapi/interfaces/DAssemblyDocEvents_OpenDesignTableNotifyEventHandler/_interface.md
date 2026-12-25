---
type: event
interface: DAssemblyDocEvents_OpenDesignTableNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_OpenDesignTableNotifyEventHandler

Post-notifies your application that a design table has been opened for editing.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_OpenDesignTableNotifyEventHandler(System.Object DesignTable)
```

## Parameters

- `DesignTable` (System.Object): Design table

## Remarks

The IAssemblyDoc event CloseDesignTableNotify pre-notifies your application that a design table that was being edited is about to be closed.

If developing a C++ application, use swAssemblyOpenDesignTableNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
