---
type: method
interface: IMultiJogLeader
member: GetLineAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
---

# IMultiJogLeader.GetLineAtIndex

Gets the symbol information for the specified line.

## Signature

```csharp
System.Object GetLineAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the line

## Return Value

Array of doubles (see Remarks)

## Remarks

The return value is the following array of doubles:

[ lineType, startPt[3], endPt[3] ]

where:
- lineType = line type. See swLineTypes_e.
- startPt[3] = XYZ line start point.
- endPt[3] = XYZ line end point.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Multi-jog Leader Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Multi-jog_Leader_Data_Example_CSharp.htm)
- [Get Multi-jog Leader Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Multi-jog_Leader_Data_Example_VBNET.htm)
- [Get Multi-jog Leader Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Multi-jog_Leader_Data_Example_VB.htm)

## See Also

- `IMultiJogLeader.GetLineCount`
- `IMultiJogLeader.IGetLineAtIndex`
