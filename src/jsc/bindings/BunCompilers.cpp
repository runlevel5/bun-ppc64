#include "root.h"

#include "BunAOTCompile.h"

extern "C" bool Bun__AOT__hasCompiler()
{
#if CPU(PPC64)
    // JavaScriptCore does not compile images for PPC64 yet: everything else runs, and --aot says it is unavailable.
    return false;
#else
    return !JSC::isFeatureRemoved(JSC::RemovableFeature::ImageCompiler);
#endif
}
