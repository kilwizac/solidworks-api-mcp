---
type: method
interface: IAssemblyDoc
member: ForceUpdateElectricalData2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ForceUpdateElectricalData2

Forces an update of electrical data.

## Signature

```csharp
System.Int32 ForceUpdateElectricalData2(System.Int32 Stream)
```

## Parameters

- `Stream` (System.Int32): Stream as defined in swElectricalStreamType_e

## Return Value

Status of update as defined in swForceUpdateElectricalDataError_e

## Remarks

Third-party applications should use this method to tell the SOLIDWORKS Design software that they have changed the electrical data. The SOLIDWORKS Design software then re-reads the data to get the updates.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14
