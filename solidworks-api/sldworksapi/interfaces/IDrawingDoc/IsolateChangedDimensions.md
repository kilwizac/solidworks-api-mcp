---
type: method
interface: IDrawingDoc
member: IsolateChangedDimensions
returns: void
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, dimensions, drawings, ui]
---

# IDrawingDoc.IsolateChangedDimensions

Isolates changed dimensions.

## Signature

```csharp
void IsolateChangedDimensions()
```

## Remarks

This method only works with drawings saved in SOLIDWORKS 2012 and later.

To isolate changed dimensions:
1. Call ISldWorks::SetUserPreferenceToggle and set its UserPreferenceValue argument to swUserPreferenceToggle_e.swUseChangedDimensions and its OnFlag argument to true.
2. Call IDrawingDoc::IsolateChangedDimensions.

## Availability

SOLIDWORKS 2012 FCS, Revision 20.0

## Examples

- [Isolate Changed Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Changed_Dimension_Example_CSharp.htm)
- [Isolate Changed Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Changed_Dimension_Example_VBNET.htm)
- [Isolate Changed Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Changed_Dimension_Example_VB.htm)
