---
type: event
interface: DAssemblyDocEvents_EquationEditorPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [assemblies]
---

# DAssemblyDocEvents_EquationEditorPreNotifyEventHandler

Notifies your application that the equation editor has been constructed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_EquationEditorPreNotifyEventHandler()
```

## Remarks

The IAssemblyDoc event EquationEditorPostNotify notifies your application that is being destroyed.

If developing a C++ application, use swAssemblyEquationEditorPretNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
