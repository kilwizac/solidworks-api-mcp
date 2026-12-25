---
type: method
interface: IInstanceToVaryOptions
member: GetModifiedDimensions
returns: void
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [dimensions, features]
---

# IInstanceToVaryOptions.GetModifiedDimensions

Gets the modified dimensions of the specified pattern instance.

## Signature

```csharp
void GetModifiedDimensions(System.Int32 Instance, out System.Object Dimensions, out System.Object Values)
```

## Parameters

- `Instance` (System.Int32): Pattern instance number (see Remarks)
- `Dimensions` (System.Object): Array of modified dimensions
- `Values` (System.Object): Array of dimension values

## Remarks

To specify Instance, you can use IInstanceToVaryOptions::GetModifiedInstances to learn which pattern instances are modified.

To calculate Instance:
1. Ensure that the D2PatternSeedOnly property in the pattern feature data object is set to false.
2. Calculate:

For a bi-directional pattern:

I = n2 * (i - 1) + (j - 1)

For a uni-directional pattern:

I = i - 1

where:
- I = pattern instance number
- n2 = number of instances in Direction 2
- i = index for Direction 1
- j = index for Direction 2

In the pattern's PropertyManager, find n2 in the Direction 2 > Spacing and Instances > Number of instances field and find [i,j] in the Modified Instances section.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [IInstanceToVaryOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IInstanceToVaryOptions.html)
