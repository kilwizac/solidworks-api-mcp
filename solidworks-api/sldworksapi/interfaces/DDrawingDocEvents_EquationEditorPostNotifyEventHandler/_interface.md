---
type: event
interface: DDrawingDocEvents_EquationEditorPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [drawings]
---

# DDrawingDocEvents_EquationEditorPostNotifyEventHandler

Notifies your application that the equation editor is being destroyed.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_EquationEditorPostNotifyEventHandler(System.Boolean Changed)
```

## Parameters

- `Changed` (System.Boolean): True if equations have changed, false if not

## Remarks

The IDrawingDoc event EquationEditorPreNotify notifies your application that the equation editor has been constructed.

If developing a C++ application, use swDrawingEquationEditorPostNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
