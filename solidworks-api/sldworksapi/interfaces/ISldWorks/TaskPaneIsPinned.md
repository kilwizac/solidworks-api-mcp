---
type: property
interface: ISldWorks
member: TaskPaneIsPinned
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.TaskPaneIsPinned

Gets or sets whether the SOLIDWORKS Task Pane is pinned.

## Signature

```csharp
System.Boolean TaskPaneIsPinned {get; set;}
```

## Return Value

True if SOLIDWORKS Task Pane is pinned, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISldWorks.ActivateTaskPane`
- `ISldWorks.CreateTaskpaneView2`
- `ISldWorks.RefreshTaskpaneContent`
- `ITaskpaneView`
