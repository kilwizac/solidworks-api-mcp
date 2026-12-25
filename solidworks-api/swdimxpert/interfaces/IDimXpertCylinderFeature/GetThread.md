---
type: method
interface: IDimXpertCylinderFeature
member: GetThread
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCylinderFeature.GetThread

Gets thread information for this DimXpert cylinder.

## Signature

```csharp
System.Boolean GetThread(out System.Boolean IsThreaded, out System.String ThreadDesignation, out System.Double ThreadDepth)
```

## Parameters

- `IsThreaded` (System.Boolean): True if the cylinder is threaded; false otherwise
- `ThreadDesignation` (System.String): Description of the thread
- `ThreadDepth` (System.Double): Depth of the thread for a threaded hole

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VB.htm)
- [Get DimXpert Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VBNET.htm)
