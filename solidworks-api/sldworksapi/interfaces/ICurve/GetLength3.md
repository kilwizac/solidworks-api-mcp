---
type: method
interface: ICurve
member: GetLength3
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [documents]
---

# ICurve.GetLength3

Gets the length of a curve between the specified parameters.

## Signature

```csharp
System.Double GetLength3(System.Double StartParam, System.Double EndParam)
```

## Parameters

- `StartParam` (System.Double): Start parameter
- `EndParam` (System.Double): End parameter

## Return Value

Length of the curve between the two parameters

## Remarks

This method returns the length of the holding (e.g., trimmed) curve and not the base curve. The now obsolete ICurve::Length2 returned the length of the base curve.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1
