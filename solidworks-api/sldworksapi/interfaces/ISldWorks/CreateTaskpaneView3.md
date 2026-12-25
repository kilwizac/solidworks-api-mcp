---
type: method
interface: ISldWorks
member: CreateTaskpaneView3
returns: TaskpaneView
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, documents, ui]
---

# ISldWorks.CreateTaskpaneView3

Creates an application-level Task Pane view.

## Signature

```csharp
TaskpaneView CreateTaskpaneView3(System.Object ImageList, System.String ToolTip)
```

## Parameters

- `ImageList` (System.Object): Array of strings of paths to six image files for the tab of this Task Pane view (see Remarks)
- `ToolTip` (System.String): Tool tip for this Task Pane view

## Return Value

Task Pane view

## Remarks

This method supports high resolution screens with high resolution operating system scaling options.

ImageList contains paths to PNG or BMP images in six pixel sizes:
- 20 X 20
- 32 X 32
- 40 X 40
- 64 X 64
- 96 X 96
- 128 X 128

The SOLIDWORKS Design user interface displays icons in three sizes: small, medium and large. After using this method to specify an image in six sizes, SOLIDWORKS selects the appropriate images to display as required by the current screen resolution or operating system scale.

| If OS scale is... | Then SOLIDWORKS icon... | Uses image pixel size... |
|---|---|---|
| 100% | Small | 20X20 |
|  | Medium | 32X32 |
|  | Large | 40X40 |
| 150% | Small | 32X32 |
|  | Medium | 40X40 |
|  | Large | 64X64 |
| 200% | Small | 40X40 |
|  | Medium | 64X64 |
|  | Large | 96X96 |
| 250% | Small | 64X64 |
|  | Medium | 96X96 |
|  | Large | 128X128 |

The images should use a 256-color palette and gray (192, 192, 192) for transparent areas.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Add Task Pane View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Task_Pane_View_Example_VB.htm)
- [Add Task Pane View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Task_Pane_View_Example_VBNET.htm)
- [Add Task Pane View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Task_Pane_View_Example_CSharp.htm)

## See Also

- `ISldWorks.ActivateTaskPane`
- `ISldWorks.RefreshTaskpaneContent`
- `ISldWorks.TaskPaneIsPinned`
- `ISldWorks.GetImageSize`
