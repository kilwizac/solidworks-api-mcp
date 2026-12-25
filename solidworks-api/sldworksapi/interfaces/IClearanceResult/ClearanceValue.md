---
type: property
interface: IClearanceResult
member: ClearanceValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2024 SP1
categories: [documents]
readonly: true
---

# IClearanceResult.ClearanceValue

Gets the clearance value.

## Signature

```csharp
System.Double ClearanceValue {get;}
```

## Return Value

Clearance value

## Remarks

This property is valid only if IClearanceResult::ClearanceType is swClearanceType_e.swClearanceType_Distance.

## Availability

SOLIDWORKS 2024 SP1 and later

## Examples

- [IClearanceVerificationMgr](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IClearanceVerificationMgr.html)
