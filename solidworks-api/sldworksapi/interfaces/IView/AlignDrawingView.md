---
type: method
interface: IView
member: AlignDrawingView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [drawings, ui]
---

# IView.AlignDrawingView

Specifies the alignment of this auxiliary drawing view.

## Signature

```csharp
System.Boolean AlignDrawingView(System.Int32 AlignViewType)
```

## Parameters

- `AlignViewType` (System.Int32): Type of alignment as defined by swAlignDrawingViewTypes_e

## Return Value

True if auxiliary drawing view alignment is set, false if not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Align Auxiliary Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Align_Auxiliary_Drawing_View_Example_VB.htm)
- [Align Auxiliary Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Align_Auxiliary_Drawing_View_Example_VBNET.htm)
- [Align Auxiliary Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Align_Auxiliary_Drawing_View_Example_CSharp.htm)

## See Also

- `IView.AlignWithView`
- `IView.GetAlignment`
- `IView.RemoveAlignment`
- `IView.UseDefaultAlignment`
