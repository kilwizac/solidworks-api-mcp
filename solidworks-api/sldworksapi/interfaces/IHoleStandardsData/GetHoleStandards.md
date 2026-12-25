---
type: method
interface: IHoleStandardsData
member: GetHoleStandards
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [documents]
---

# IHoleStandardsData.GetHoleStandards

Gets Hole Wizard standards.

## Signature

```csharp
System.Boolean GetHoleStandards(out System.Object Indexes, out System.Object Names)
```

## Parameters

- `Indexes` (System.Object): Array of Hole Wizard standards as defined in swWzdHoleStandards_e
- `Names` (System.Object): Array of names of Hole Wizard standards

## Return Value

True if Hole Wizard standards retrieved successfully, false if not

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IHoleStandardsData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHoleStandardsData.html)

## See Also

- `IHoleStandardsData.GetFastenerTable`
- `IHoleStandardsData.GetFastenerTableTypes`
- `IHoleStandardsData.GetFastenerTypes`
