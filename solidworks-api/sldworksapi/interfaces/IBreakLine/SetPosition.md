---
type: method
interface: IBreakLine
member: SetPosition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings]
---

# IBreakLine.SetPosition

Sets the locations of the break lines in the drawing view.

## Signature

```csharp
System.Boolean SetPosition(System.Double Position1, System.Double Position2)
```

## Parameters

- `Position1` (System.Double): Location of the first break line
- `Position2` (System.Double): Location of the second break line

## Return Value

True if the break lines are positioned, false if not

## Remarks

Call IModelDoc2::EditRebuild3 after calling this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Create Break View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_VB.htm)
- [Create Break View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_VBNET.htm)
- [Create Break View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Broken_View_Example_CSharp.htm)

## See Also

- `IBreakLine.GetPosition`
