---
type: method
interface: ISldWorks
member: ActivateTaskPane
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, documents, ui]
---

# ISldWorks.ActivateTaskPane

Activates the specified task pane.

## Signature

```csharp
System.Boolean ActivateTaskPane(System.Int32 TaskPaneID)
```

## Parameters

- `TaskPaneID` (System.Int32): ID of task pane as defined in swTaskPaneTab_e

## Return Value

True if the specified task pane is activated, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISldWorks.CreateTaskpaneView2`
- `ISldWorks.RefreshTaskpaneContent`
- `ISldWorks.TaskPaneIsPinned`
- `ITaskpaneView`
