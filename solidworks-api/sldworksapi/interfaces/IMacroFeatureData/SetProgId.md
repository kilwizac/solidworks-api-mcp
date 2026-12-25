---
type: method
interface: IMacroFeatureData
member: SetProgId
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP4
categories: [features]
---

# IMacroFeatureData.SetProgId

Sets the version-independent program ID that is valid for this COM feature.

## Signature

```csharp
void SetProgId(System.String ProgId)
```

## Parameters

- `ProgId` (System.String): Name of the program ID for the component that implements the COM feature handler

## Remarks

See Exposed COM DLL or Executable and Macro Features for details about macro features that define their behavior using COM.

## Availability

SOLIDWORKS 2006 SP4, Revision Number 14.4

## See Also

- `IMacroFeatureData.GetProgId`
- `IMacroFeatureData.IsCOMFeature`
