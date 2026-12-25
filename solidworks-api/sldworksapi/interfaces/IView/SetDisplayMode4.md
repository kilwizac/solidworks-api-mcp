---
type: method
interface: IView
member: SetDisplayMode4
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [drawings, ui]
---

# IView.SetDisplayMode4

Sets the display mode of this drawing view.

## Signature

```csharp
System.Boolean SetDisplayMode4(System.Boolean UseParent, System.Int32 Mode, System.Boolean Faceted, System.Boolean Edges, System.Boolean CThreadHighQuality)
```

## Parameters

- `UseParent` (System.Boolean): True to use the parent's settings, false to use this drawing view's local settings (see Remarks)
- `Mode` (System.Int32): Display mode of the drawing view as defined in swDisplayMode_e (see Remarks)
- `Faceted` (System.Boolean): True for draft quality, false for precision quality (see Remarks)
- `Edges` (System.Boolean): True if edges are displayed when this view is in shaded mode, false if not
- `CThreadHighQuality` (System.Boolean): True for precision quality cosmetic threads, false for draft quality

## Return Value

True if the display mode is reset, false if not

## Remarks

If UseParent is true and a parent view:
- Exists, then this method's Mode, Faceted, and Edges parameters are ignored.
- Does not exist, then this method does not change the current display mode of this drawing view.

Mode specifies the drawing view display as defined by swDisplayMode_e.:
- swWIREFRAME
- swHIDDEN (Hidden Lines Removed)
- swHIDDEN_GREYED (Hidden Lines Visible)
- swSHADED
- swSHADED_EDGES

swDisplayMode_e also contains three other values that seem to indicate faceted (draft) geometry:
- swFACETED_WIREFRAME
- swFACETED_HIDDEN_GREYED
- swFACETED_HIDDEN

However in this method, you must use the Faceted parameter (not the Mode parameter) to specify draft or precision quality. If you specify Mode with swFACETED_WIREFRAME, swFACETED_HIDDEN_GREYED, or swFACETED_HIDDEN, then SOLIDWORKS instead uses swWIREFRAME, swHIDDEN_GREYED, or swHIDDEN.

NOTE: Just as displaying geometry precisely can decrease performance, setting the Faceted argument to true (draft quality) can increase performance.

| To determine for this view... | Use... |
|---|---|
| Whether its edges are displayed when it's in shaded mode | IView::GetDisplayEdgesInShadedMode |
| Whether its geometry is faceted | IView::GetFacettedHlrDisplay |
| Its current display mode | IView::GetDisplayMode2 |
| Whether its parent's display mode is being used | IView::GetUseParentDisplayMode |
| Its cosmetic thread display quality | IView::GetCThreadQuality |

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

- [Set Display Mode of View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Display_Mode_of_View_Example_VBNET.htm)
- [Set Display Mode of View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Display_Mode_of_View_Example_CSharp.htm)
- [Example on the help page of IView.SetDisplayMode4](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IView~SetDisplayMode4.html)
