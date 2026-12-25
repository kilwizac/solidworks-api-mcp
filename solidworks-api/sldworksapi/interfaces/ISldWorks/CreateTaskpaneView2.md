---
type: method
interface: ISldWorks
member: CreateTaskpaneView2
returns: TaskpaneView
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [core, documents, ui]
---

# ISldWorks.CreateTaskpaneView2

Obsolete. Superseded by ISldworks::CreateTaskpaneView3.

## Signature

```csharp
TaskpaneView CreateTaskpaneView2(System.String Bitmap, System.String ToolTip)
```

## Parameters

- `Bitmap` (System.String): Path and file name of the bitmap for the tab of this Task Pane view (see Remarks)
- `ToolTip` (System.String): ToolTip for this Task Pane view

## Return Value

Task Pane view

## Remarks

The bitmap should be 16 colors and 16 x 18 (width x height) pixels. Any portions of the bitmap that are white (RGB 255,255,255) will be transparent.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISldWorks.ActivateTaskPane`
- `ISldWorks.RefreshTaskpaneContent`
- `ISldWorks.TaskPaneIsPinned`
