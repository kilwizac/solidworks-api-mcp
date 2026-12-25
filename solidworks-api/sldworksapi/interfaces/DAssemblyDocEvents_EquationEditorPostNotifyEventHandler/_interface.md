---
type: event
interface: DAssemblyDocEvents_EquationEditorPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [assemblies]
---

# DAssemblyDocEvents_EquationEditorPostNotifyEventHandler

Notifies your application that the equation editor is being destroyed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_EquationEditorPostNotifyEventHandler(System.Boolean Changed)
```

## Parameters

- `Changed` (System.Boolean): True if equations have changed, false if not

## Remarks

The IAssemblyDoc event EquationEditorPreNotify notifies your application that the equation editor has been constructed.

If developing a C++ application, use swAssemblyEquationEditorPostNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
