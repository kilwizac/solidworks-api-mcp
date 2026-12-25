---
type: method
interface: IHoleStandardsData
member: GetFastenerTable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [documents]
---

# IHoleStandardsData.GetFastenerTable

Gets the Hole Wizard fastener table for the specified Hole Wizard standard, fastener ID, and fastener table type ID.

## Signature

```csharp
System.Boolean GetFastenerTable(System.String StandardName, System.Int32 FastenerID, System.Int32 TableID, out System.Object HoleTable)
```

## Parameters

- `StandardName` (System.String): Standard name (see Remarks)
- `FastenerID` (System.Int32): Fastener ID (see Remarks)
- `TableID` (System.Int32): Fastener table type ID (see Remarks)
- `HoleTable` (System.Object): IHoleDataTable

## Return Value

True if fastener data table successfully retrieved, false if not

## Remarks

To set:
- StandardName, use IHoleStandardsData::GetHoleStandards.
- FastenerID, use IHoleStandardsData::GetFastenerTypes.
- TableID, use IHoleStandardsData::GetFastenerTableTypes.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IHoleStandardsData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHoleStandardsData.html)
