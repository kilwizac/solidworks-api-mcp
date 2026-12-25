---
type: property
interface: ISaveBodyFeatureData
member: CopyCustomProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, file-io, geometry]
readonly: false
---

# ISaveBodyFeatureData.CopyCustomProperties

Gets or sets whether to copy custom properties to the new parts.

## Signature

```csharp
System.Boolean CopyCustomProperties {get; set;}
```

## Return Value

See Remarks

## Remarks

For VBA, .NET:

True to copy custom properties to the new parts, false to not.

For C++:

VARIANT_TRUE (-1) to copy custom properties to the new parts, VARIANT_FALSE (0) to not.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
