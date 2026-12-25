---
type: method
interface: IHoleStandardsData
member: GetFastenerTableTypes
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [documents]
---

# IHoleStandardsData.GetFastenerTableTypes

Gets the array of three fastener table type IDs for the given fastener in the given Hole Wizard standard.

## Signature

```csharp
System.Boolean GetFastenerTableTypes(System.String StandardName, System.Int32 FastenerID, out System.Object FastenerTableTypeIDs)
```

## Parameters

- `StandardName` (System.String): Standard name (see Remarks)
- `FastenerID` (System.Int32): Fastener ID (see Remarks)
- `FastenerTableTypeIDs` (System.Object): Array of three fastener table type IDs (see Remarks)

## Return Value

True if the fastener table type IDs are successfully retrieved, false if not

## Remarks

Each fastener in a given standard has three tables associated with it: size, thread data, and screw clearances. This method retrieves internal IDs of all three table types as defined in swFastenerTableTypes_e for FastenerID in StandardName.

To set:
- StandardName, use IHoleStandardsData::GetHoleStandards.
- FastenerID, use IHoleStandardsData::GetFastenerTypes.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IHoleStandardsData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHoleStandardsData.html)
