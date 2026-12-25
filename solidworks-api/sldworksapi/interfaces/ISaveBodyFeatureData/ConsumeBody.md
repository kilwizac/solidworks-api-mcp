---
type: property
interface: ISaveBodyFeatureData
member: ConsumeBody
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, file-io, geometry]
readonly: false
---

# ISaveBodyFeatureData.ConsumeBody

Gets or sets whether to consume all bodies in the original part.

## Signature

```csharp
System.Boolean ConsumeBody {get; set;}
```

## Return Value

See Remarks

## Remarks

For VBA, .NET:

True to consume all bodies in the original part, false to not.

For C++:

VARIANT_TRUE (-1) to consume all bodies in the original part, VARIANT_FALSE (0) to not.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
