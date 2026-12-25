---
type: method
interface: IInstanceToVaryOptions
member: SetD1IncrementDimensions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [dimensions, features]
---

# IInstanceToVaryOptions.SetD1IncrementDimensions

Sets the dimensions to increment in Direction 1.

## Signature

```csharp
System.Boolean SetD1IncrementDimensions(System.Object IncrementDimensions, System.Object IncrementDimValues)
```

## Parameters

- `IncrementDimensions` (System.Object): Array of dimensions to increment
- `IncrementDimValues` (System.Object): Array of dimension increments in Direction 1

## Return Value

True if the dimensions are incremented successfully, false if not

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [IInstanceToVaryOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IInstanceToVaryOptions.html)
