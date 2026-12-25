---
type: method
interface: IInstanceToVaryOptions
member: SetD2IncrementDimensions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [dimensions, features]
---

# IInstanceToVaryOptions.SetD2IncrementDimensions

Sets the dimensions to increment in Direction 2.

## Signature

```csharp
System.Boolean SetD2IncrementDimensions(System.Object IncrementDimensions, System.Object IncrementDimValues)
```

## Parameters

- `IncrementDimensions` (System.Object): Array of dimensions to increment
- `IncrementDimValues` (System.Object): Array of dimension increments in Direction 2

## Return Value

True if the dimensions are incremented successfully, false if not

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
