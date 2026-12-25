---
type: method
interface: ISaveBodyFeatureData
member: RemoveSaveBodies
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, file-io, geometry]
---

# ISaveBodyFeatureData.RemoveSaveBodies

Removes the specified bodies from this Save Bodies feature.

## Signature

```csharp
System.Boolean RemoveSaveBodies(System.Object Bodies)
```

## Parameters

- `Bodies` (System.Object): Array of bodies to remove from this Save Bodies feature

## Return Value

True if the bodies are removed from this Save Bodies feature, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISaveBodyFeatureData.AddSaveBodies`
- `ISaveBodyFeatureData.GetSaveBodies`
