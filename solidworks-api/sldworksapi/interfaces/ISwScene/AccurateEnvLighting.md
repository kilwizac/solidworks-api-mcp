---
type: property
interface: ISwScene
member: AccurateEnvLighting
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.AccurateEnvLighting

Gets or sets whether to use the accurate environment lighting calculations from the high dynamic range imaging (HDRI) scene environment.

## Signature

```csharp
System.Boolean AccurateEnvLighting {get; set;}
```

## Return Value

True to use the accurate environment lighting calculations from the HDRI scene environment, false to not

## Remarks

This property is valid only when a ray-trace rendering engine is active.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
