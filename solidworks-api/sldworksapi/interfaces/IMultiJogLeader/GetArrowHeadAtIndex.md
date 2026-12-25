---
type: method
interface: IMultiJogLeader
member: GetArrowHeadAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
---

# IMultiJogLeader.GetArrowHeadAtIndex

Gets information for the specified arrow head.

## Signature

```csharp
System.Object GetArrowHeadAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the arrow head

## Return Value

Array of doubles (see Remarks)

## Remarks

The return value is the following array of doubles:

[ arrowHeadPt[3], arrowHeadDir[3], arrowHeadWidth, arrowHeadHeight, arrowHeadStyle ]

where:
- arrowHeadPt[3] = XYZ arrow head tip location.
- arrowHeadDir[3] = XYZ arrow head direction.
- arrowHeadWidth = arrow head width where the width is measured along the arrow head direction.
- arrowHeadHeight = arrow head height.
- arrowHeadStyle = arrow head style; for example, open, closed, and so on. See swArrowStyle_e.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IMultiJogLeader.GetArrowHeadCount`
- `IMultiJogLeader.IGetArrowHeadAtIndex`
