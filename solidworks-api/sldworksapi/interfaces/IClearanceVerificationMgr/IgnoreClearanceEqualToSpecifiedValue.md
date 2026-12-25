---
type: property
interface: IClearanceVerificationMgr
member: IgnoreClearanceEqualToSpecifiedValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2024 SP1
categories: [documents]
readonly: false
---

# IClearanceVerificationMgr.IgnoreClearanceEqualToSpecifiedValue

Gets or sets whether to ignore clearances equal to or greater than IClearanceVerificationMgr::GetMinimumAcceptableClearance.

## Signature

```csharp
System.Boolean IgnoreClearanceEqualToSpecifiedValue {get; set;}
```

## Return Value

True to ignore clearances equal to or greater than the specified value, false to not

## Remarks

If this property is true, use IClearanceVerificationMgr::SetMinimumAcceptableClearance to specify the minimum clearance value, at or above which clearances are ignored.

## Availability

SOLIDWORKS 2024 SP1 and later

## Examples

- [IClearanceVerificationMgr](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IClearanceVerificationMgr.html)
