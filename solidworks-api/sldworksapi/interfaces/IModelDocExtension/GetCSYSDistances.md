---
type: method
interface: IModelDocExtension
member: GetCSYSDistances
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2024 SP1
categories: [core, ui]
---

# IModelDocExtension.GetCSYSDistances

Gets the specified distances between two selected coordinate systems.

## Signature

```csharp
System.Boolean GetCSYSDistances(out System.Double TotDistance, out System.Double XDistance, out System.Double YDistance, out System.Double ZDistance)
```

## Parameters

- `TotDistance` (System.Double): Distance between origins
- `XDistance` (System.Double): Distance between X axes
- `YDistance` (System.Double): Distance between Y axes
- `ZDistance` (System.Double): Distance between Z axes

## Return Value

True if distances successfully retrieved, false if not

## Remarks

This method corresponds to the SOLIDWORKS measure tool's calculation of distance between two coordinate systems. See SOLIDWORKS online help > Fundamentals > Measure Tool for more information.

## Availability

SOLIDWORKS 2024 SP01, Revision Number 32.1

## See Also

- `IModelDocExtension.GetCSYSEulersAngularRotation`
- `IModelDocExtension.GetCSYSXYZAngularRotation`
