---
type: method
interface: IPartDoc
member: ICreateSurfaceFeatureFromBodyCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, features, geometry, parts, ui]
---

# IPartDoc.ICreateSurfaceFeatureFromBodyCount2

Gets the number of surface features to create from the body.

## Signature

```csharp
System.Int32 ICreateSurfaceFeatureFromBodyCount2(Body2 Body, System.Int32 Options)
```

## Parameters

- `Body` (Body2): Body from which to create surface features
- `Options` (System.Int32): Options as defined in swCreateFeatureBodyOpts_e

## Return Value

Number of surface features to create from the body

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPartDoc.ICreateSurfaceFeatureFromBody`
- `IPartDoc.ICreateFeatureFromBody4`
- `IPartDoc.CreateFeatureFromBody3`
- `IPartDoc.CreateSurfaceFeatureFromBody`
