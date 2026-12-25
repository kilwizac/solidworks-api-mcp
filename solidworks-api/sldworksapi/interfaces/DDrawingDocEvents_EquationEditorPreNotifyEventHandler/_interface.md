---
type: event
interface: DDrawingDocEvents_EquationEditorPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [drawings]
---

# DDrawingDocEvents_EquationEditorPreNotifyEventHandler

Notifies your application that an the equation editor has been constructed.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_EquationEditorPreNotifyEventHandler()
```

## Remarks

The IDrawingDoc event EquationEditorPostNotify notifies your application that is being destroyed.

If developing a C++ application, use swDrawingEquationEditorPreNotify to register for this notification.

## Availability

SoldiWorks 2007 SP4, Revision Number 15.4
