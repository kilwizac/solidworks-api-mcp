---
type: method
interface: IView
member: AlignWithView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings, ui]
---

# IView.AlignWithView

Sets view alignment.

## Signature

```csharp
System.Boolean AlignWithView(System.Int32 AlignType, View BaseView)
```

## Parameters

- `AlignType` (System.Int32): Type of alignment to set as defined by swAlignViewTypes_e
- `BaseView` (View): View with which to align, if aligning with another view

## Return Value

True if view alignment is set, false if not

## Remarks

AlignType tells how to align this view.

| If AlignType is set to... | Then BaseView... |
|---|---|
| swAlignViewHorizontalCenter | must be specified as the view with which to align. |
| swAlignViewVerticalCenter | must be specified as the view with which to align. |
| swAlignViewHorizontalOrigin | must be specified as the view with which to align. |
| swAlignViewVerticalOrigin | must be specified as the view with which to align. |
| swNoViewAlignment | is ignored. |
| swDefaultViewAlignment | is ignored. |

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Align Drawing Views (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Align_Drawing_Views_Example_CSharp.htm)
- [Align Drawing Views (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Align_Drawing_Views_Example_VBNET.htm)
- [Align Drawing Views (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Align_Drawing_Views_Example_VB.htm)

## See Also

- `IView.GetAlignment`
- `IView.RemoveAlignment`
- `IView.UseDefaultAlignment`
- `IView.AlignDrawingView`
