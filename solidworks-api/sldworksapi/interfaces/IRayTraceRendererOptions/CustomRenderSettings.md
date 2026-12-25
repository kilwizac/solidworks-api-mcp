---
type: property
interface: IRayTraceRendererOptions
member: CustomRenderSettings
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.CustomRenderSettings

Gets or sets whether to enable custom render settings.

## Signature

```csharp
System.Boolean CustomRenderSettings {get; set;}
```

## Return Value

True to enable custom render settings, false to not

## Remarks

Enabling custom render settings allows access to the number of:
- reflections
- refractions

in the final render.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
