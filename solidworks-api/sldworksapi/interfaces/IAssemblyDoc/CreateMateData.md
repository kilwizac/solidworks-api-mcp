---
type: method
interface: IAssemblyDoc
member: CreateMateData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.CreateMateData

Creates a mate feature data object for the specified mate type.

## Signature

```csharp
System.Object CreateMateData(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Type of mate to create as defined in swMateType_e (see Remarks)

## Return Value

IMateFeatureData

## Remarks

Type must be one of the following mate types as defined in swMateType_e:
- swMateANGLE
- swMateCAMFOLLOWER
- swMateCOINCIDENT
- swMateCONCENTRIC
- swMateDISTANCE
- swMateGEAR
- swMateHINGE
- swMateLINEARCOUPLER
- swMateLOCK
- swMatePARALLEL
- swMatePERPENDICULAR
- swMatePROFILECENTER
- swMateRACKPINION
- swMateSCREW
- swMateSLOT
- swMateSYMMETRIC
- swMateTANGENT
- swMateUNIVERSALJOINT
- swMateWIDTH

To create a mate, see the IAssemblydoc::CreateMate Remarks section.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMateFeatureData.html)

## See Also

- `IAssemblyDoc.AutoMateRepair`
