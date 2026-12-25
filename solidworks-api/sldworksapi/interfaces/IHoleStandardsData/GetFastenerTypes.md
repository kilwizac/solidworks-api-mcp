---
type: method
interface: IHoleStandardsData
member: GetFastenerTypes
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [documents]
---

# IHoleStandardsData.GetFastenerTypes

Gets the fasteners in the specified Hole Wizard standard.

## Signature

```csharp
System.Boolean GetFastenerTypes(System.String StandardName, out System.Object FastenerIndexes, out System.Object FastenerNames)
```

## Parameters

- `StandardName` (System.String): Standard name (see Remarks)
- `FastenerIndexes` (System.Object): Array of fastener indexes
- `FastenerNames` (System.Object): Array of fastener names

## Return Value

True if fastener types successfully retrieved, false if not

## Remarks

To set StandardName, use IHoleStandardsData::GetHoleStandards.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IHoleStandardsData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHoleStandardsData.html)
