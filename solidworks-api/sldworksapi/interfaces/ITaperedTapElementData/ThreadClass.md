---
type: property
interface: ITaperedTapElementData
member: ThreadClass
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# ITaperedTapElementData.ThreadClass

Gets or sets the thread class for this tapered tap hole element.

## Signature

```csharp
System.Int32 ThreadClass {get; set;}
```

## Return Value

Thread class as defined in swTaperedTapThreadClass_e

## Remarks

This property is valid only if ITaperedTapElementData::ThreadClassOverride is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [ITaperedTapElementData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ITaperedTapElementData.html)
