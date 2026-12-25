---
type: event
interface: DPartDocEvents_EquationEditorPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [parts]
---

# DPartDocEvents_EquationEditorPreNotifyEventHandler

Notifies your application that an the equation editor has been constructed.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_EquationEditorPreNotifyEventHandler()
```

## Remarks

The PartDoc event EquationEditorPostNotify notifies your application that is being destroyed.

If developing a C++ application, use swPartEquationPreNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
