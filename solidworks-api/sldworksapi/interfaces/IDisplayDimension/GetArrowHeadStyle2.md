---
type: method
interface: IDisplayDimension
member: GetArrowHeadStyle2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions]
---

# IDisplayDimension.GetArrowHeadStyle2

Gets the arrowhead style used by this display dimension.

## Signature

```csharp
System.Boolean GetArrowHeadStyle2(ref System.Int32 Style1, ref System.Int32 Style2)
```

The help page gives `Style1` and `Style2` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Style1` (System.Int32): Arrowhead style of first arrowhead as defined in swArrowStyle_e
- `Style2` (System.Int32): Arrowhead style of second arrowhead as defined in swArrowStyle_e

## Return Value

True if the styles are set, false if not

## Remarks

The arrowhead style for a display dimension is controlled by a value stored in one of two places: on the owning document or on the individual display dimension. Use this method and IDisplayDimension::GetUseDocArrowHeadStyle to get the current values for these settings. Use IDisplayDimension::SetArrowHeadStyle2 to set the arrowhead style.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
