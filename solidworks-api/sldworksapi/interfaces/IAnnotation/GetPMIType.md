---
type: method
interface: IAnnotation
member: GetPMIType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IAnnotation.GetPMIType

Gets the type of Product and Manufacturing Information (PMI) associated with this STEP 242 annotation.

## Signature

```csharp
System.Int32 GetPMIType()
```

## Return Value

PMI type for this annotation as defined in swPMIType_e

## Remarks

This API does not yet support note annotations.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IAnnotation.GetPMIData`
