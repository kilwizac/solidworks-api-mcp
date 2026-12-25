---
type: event
interface: DSldWorksEvents_DisplayPaneActivationNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2024 SP2
categories: [documents]
---

# DSldWorksEvents_DisplayPaneActivationNotifyEventHandler

Fired when the Display Pane is activated.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_DisplayPaneActivationNotifyEventHandler(System.Int32 ActivePaneIndex)
```

## Parameters

- `ActivePaneIndex` (System.Int32): Display Pane as defined by swDisplayPaneIndex_e

## Remarks

If developing a C++ application, use swAppDisplayPaneActivationNotify to register for this notification.

## Availability

SOLIDWORKS 2024 SP02, Revision Number 32.2

## Examples

- [Create Task Pane View Add-in (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_TaskPaneView_Add-in_Example_CSharp.htm)
